import fs from "node:fs";
const css = fs.readFileSync("dist/style.css", "utf8");
const font = "node_modules/@fontsource-variable/space-grotesk";
// Keep font faces outside @scope. Relative URLs work in both Vite and npm consumers.
const faces = fs.readFileSync(font + "/wght.css", "utf8");
fs.mkdirSync("dist/files", { recursive: true });
for (const [, file] of faces.matchAll(/url\(\.\/files\/([\w.-]+)\)/g)) {
  fs.copyFileSync(font + "/files/" + file, "dist/files/" + file);
}
fs.copyFileSync(font + "/LICENSE", "dist/Space-Grotesk-LICENSE");
fs.writeFileSync(
  "dist/style.css",
  faces + "\n@scope (.destiny) {\n" + css.replaceAll(":root, :host", ":scope") + "\n}",
);
fs.writeFileSync("dist/style.css.d.ts", "export {};\n");
