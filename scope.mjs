import fs from "node:fs";
const css = fs.readFileSync("dist/style.css", "utf8");
fs.writeFileSync(
  "dist/style.css",
  "@scope (.destiny) {\n" + css.replaceAll(":root, :host", ":scope") + "\n}",
);
fs.writeFileSync("dist/style.css.d.ts", "export {};\n");
