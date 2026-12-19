import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "destiny-audit-"));
try {
  const file = join(dir, "page.tsx");
  const run = (body) => {
    writeFileSync(
      file,
      'import { Button } from "./ui"; import "./dist/style.css";\n' + body,
    );
    return spawnSync(process.execPath, ["audit-ui.mjs", file], {
      encoding: "utf8",
    });
  };
  const ok = run("const sample = <Button>Send</Button>");
  assert.equal(ok.status, 0, ok.stderr);
  const bad = run(
    'const raw = <input data-slot="input"/>; const html = `<button>Send</button>`; document.createElement("textarea");',
  );
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /component for input/);
  assert.match(bad.stderr, /Raw control markup/);
  assert.match(bad.stderr, /component for textarea/);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
