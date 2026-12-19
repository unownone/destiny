// Run from the consuming app with its build-time TypeScript installation.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const ts = createRequire(join(process.cwd(), "package.json"))("typescript");
const kit =
  JSON.parse(readFileSync("package.json", "utf8")).name === "@unownone/destiny";
const controls = new Set([
  "button",
  "input",
  "textarea",
  "select",
  "label",
  "dialog",
  "progress",
  "table",
]);
const raw = /<\s*(button|input|textarea|select|label|dialog|progress|table)\b/i;
const errors = [];
let sources = 0,
  components = 0,
  styles = 0;

function audit(file) {
  if (statSync(file).isDirectory()) {
    for (const child of readdirSync(file)) {
      if (
        !["node_modules", "dist", "site", "coverage"].includes(child) &&
        !child.startsWith(".")
      )
        audit(join(file, child));
    }
    return;
  }
  if (!/\.(?:[cm]?[jt]sx?|html|css)$/.test(file)) return;
  const source = readFileSync(file, "utf8");
  const report = (offset, message) =>
    errors.push(
      file + ":" + source.slice(0, offset).split("\n").length + " " + message,
    );
  sources++;
  if (file.endsWith(".html")) {
    const match = raw.exec(source);
    if (match) report(match.index, "Use a Destiny component for " + match[1]);
    return;
  }
  if (file.endsWith(".css")) {
    if (/@import\s+["']@unownone\/destiny\/style\.css["']/.test(source))
      styles++;
    return;
  }
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const factories = new Set(["createElement", "jsx", "jsxs", "h"]);
  function visit(node) {
    const fail = (message) => report(node.getStart(tree), message);
    if (ts.isImportDeclaration(node)) {
      const spec = node.moduleSpecifier.text;
      if (spec === "@unownone/destiny" || (kit && spec === "./ui"))
        components++;
      if (
        spec === "@unownone/destiny/style.css" ||
        (kit && spec === "./dist/style.css")
      )
        styles++;
      if (
        /^(?:@radix-ui\/|radix-ui$|@base-ui\/|@mui\/|@chakra-ui\/|antd$)/.test(
          spec,
        )
      )
        fail("Import UI primitives through Destiny");
      const imports = node.importClause?.namedBindings;
      if (imports && ts.isNamedImports(imports)) {
        for (const item of imports.elements)
          if (item.propertyName?.text === "createElement")
            factories.add(item.name.text);
      }
    }
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(tree);
      if (controls.has(tag)) fail("Use a Destiny component for " + tag);
    }
    if (ts.isCallExpression(node)) {
      const name = node.expression.getText(tree).split(".").pop();
      const tag = node.arguments[0];
      if (
        factories.has(name) &&
        tag &&
        ts.isStringLiteralLike(tag) &&
        controls.has(tag.text)
      ) {
        const previous = source
          .slice(0, node.getStart(tree))
          .split("\n")
          .at(-2)
          ?.trim();
        if (!(
          tag.text === "textarea" &&
          previous === "// destiny-audit: offscreen clipboard fallback" &&
          node.expression.getText(tree) === "document.createElement"
        ))
          fail("Use a Destiny component for " + tag.text);
      }
    }
    if (
      (ts.isStringLiteralLike(node) ||
        ts.isTemplateHead(node) ||
        ts.isTemplateMiddle(node) ||
        ts.isTemplateTail(node)) &&
      raw.test(node.text)
    )
      fail("Raw control markup must use Destiny");
    ts.forEachChild(node, visit);
  }
  visit(tree);
}
for (const root of process.argv.slice(2)) audit(root);
if (!components || !styles)
  errors.push(
    "Expected Destiny components and its stylesheet in the scanned sources",
  );
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else console.log("Destiny UI audit passed for " + sources + " source files");
