import ts from "typescript";
import { readFileSync, writeFileSync } from "node:fs";
const source = ts.createSourceFile(
  "catalog.tsx",
  readFileSync("catalog.tsx", "utf8"),
  ts.ScriptTarget.Latest,
  true,
);
const groups = source.statements
  .filter(ts.isVariableStatement)
  .flatMap((s) => s.declarationList.declarations)
  .find((d) => d.name.getText() === "groups").initializer;
const names = new Set();
const rows = groups.properties.map((group) => {
  const examples = group.initializer.elements.map((demo) => {
    const [name, description] = demo.elements;
    if (names.has(name.text)) throw Error(name.text);
    names.add(name.text);
    return "| `" + name.text + "` | " + description.text + " |";
  });
  return (
    "## " +
    group.name.getText().replaceAll('"', "") +
    "\n\n| Component | Usage |\n| --- | --- |\n" +
    examples.join("\n")
  );
});
const modules = readFileSync("ui/index.ts", "utf8").matchAll(
  /from ".\/(.+)\.js"/g,
);
const files = Array.from(modules, (m) => "ui/" + m[1] + ".tsx");
const program = ts.createProgram(files, {
  jsx: ts.JsxEmit.ReactJSX,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
});
const checker = program.getTypeChecker();
const inventory = files.map((file) => {
  const symbols = checker.getExportsOfModule(
    checker.getSymbolAtLocation(program.getSourceFile(file)),
  );
  return (
    "| [" +
    file.slice(3, -4) +
    "](" +
    file +
    ") | " +
    symbols.map((s) => "`" + s.name + "`").join(", ") +
    " |"
  );
});
writeFileSync(
  "COMPONENTS.md",
  "# Destiny component inventory\n\n" +
    names.size +
    " interactive examples. Run `npm run dev` and open Components to filter by name, category or purpose. Regenerate this file with `node inventory.mjs`.\n\n" +
    rows.join("\n\n") +
    "\n\n## Complete public API by source module\n\n| Module | Exports |\n| --- | --- |\n" +
    inventory.join("\n") +
    "\n",
);
