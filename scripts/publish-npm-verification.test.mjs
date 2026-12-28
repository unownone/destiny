import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

// Exercise the real publish step, not a second implementation. No registry
// network traffic, OIDC credentials, or actual npm executable is used.
const workflow = readFileSync(new URL("../.github/workflows/publish-npm.yml", import.meta.url), "utf8");
const step = workflow.split("      - name: Publish only missing immutable versions\n")[1];
assert.ok(step);
const run = step.split("        run: |\n")[1];
assert.ok(run);
const script = run.trimEnd().split("\n").map(line => {
  assert.ok(line.startsWith("          "), "unexpected publish step indentation");
  return line.slice(10);
}).join("\n");

function exercise(statuses, { publishFails = false, digestMismatch = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "destiny-npm-verification-"));
  try {
    mkdirSync(join(dir, "bin"));
    const archive = "unownone-destiny-1.8.1.tgz";
    const bytes = Buffer.from("mock archive: never publish");
    const digest = createHash("sha256").update(bytes).digest("hex");
    writeFileSync(join(dir, archive), bytes);
    writeFileSync(join(dir, "SHA256SUMS"), digest + "  " + archive + "\n");
    writeFileSync(join(dir, "statuses.json"), JSON.stringify(statuses));
    writeFileSync(join(dir, "registry.mjs"), `
      import {createHash} from "node:crypto";
      import {readFileSync, writeFileSync, appendFileSync} from "node:fs";
      import assert from "node:assert/strict";
      globalThis.fetch = async (url, options) => {
        assert.equal(url, "https://registry.npmjs.org/@unownone%2fdestiny/1.8.1");
        assert.equal(options.cache, "no-store");
        assert.equal(options.headers["Cache-Control"], "no-cache");
        assert.equal(options.redirect, "error");
        assert.ok(options.signal instanceof AbortSignal);
        const statuses = JSON.parse(readFileSync("statuses.json", "utf8"));
        assert.ok(statuses.length, "unexpected extra registry request");
        const status = statuses.shift();
        writeFileSync("statuses.json", JSON.stringify(statuses));
        appendFileSync("lookups", status + "\\n");
        if (status === "network") throw new Error("mock network failure");
        if (status === "invalid-json") return new Response("wat", {status: 200});
        if (typeof status === "number") return new Response("error", {status});
        const integrity = "sha512-" + createHash("sha512").update(readFileSync(process.env.ARCHIVE)).digest("base64");
        return Response.json({
          name: status === "wrong-name" ? "wrong-package" : "@unownone/destiny",
          version: status === "wrong-version" ? "9.9.9" : "1.8.1",
          dist: {integrity: status === "mismatch" ? "sha512-invalid" : integrity}
        });
      };
    `);
    writeFileSync(join(dir, "bin", "npm"), `#!/usr/bin/env bash
set -euo pipefail
test "$*" = 'publish ./unownone-destiny-1.8.1.tgz --ignore-scripts --registry=https://registry.npmjs.org --access=public --tag latest'
printf 'publish\\n' >> publishes
exit ${publishFails ? 1 : 0}
`, { mode: 0o755 });
    writeFileSync(join(dir, "bin", "sleep"), `#!/usr/bin/env bash
test "$*" = 5
printf 'sleep\\n' >> sleeps
`, { mode: 0o755 });
    // NODE_OPTIONS injects a mock fetch into the genuine Node executable.
    const result = spawnSync("bash", ["-c", script], {
      cwd: dir,
      env: {
        ...process.env,
        PATH: join(dir, "bin") + ":" + process.env.PATH,
        NODE_OPTIONS: "--import=" + join(dir, "registry.mjs"),
        VERSION: "1.8.1",
        EXPECTED: digestMismatch ? "invalid" : digest,
        DIST_TAG: "latest"
      },
      encoding: "utf8",
      timeout: 30000
    });
    assert.ifError(result.error);
    const lines = name => {
      try { return readFileSync(join(dir, name), "utf8").trim().split("\n"); }
      catch (error) { if (error.code === "ENOENT") return []; throw error; }
    };
    return { status: result.status, output: result.stdout + result.stderr, publishes: lines("publishes").length, sleeps: lines("sleeps").length, lookups: lines("lookups").length };
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

test("successful publish waits for transient 404 without publishing twice", () => {
  const r = exercise([404, 404, 404, "identical"]);
  assert.equal(r.status, 0, r.output);
  assert.equal(r.publishes, 1);
  assert.equal(r.sleeps, 2);
  assert.equal(r.lookups, 4);
});
test("already present identical version is not republished", () => {
  const r = exercise(["identical", "identical"]);
  assert.equal(r.status, 0, r.output);
  assert.equal(r.publishes, 0);
  assert.equal(r.sleeps, 0);
});
test("persistent missing version has a finite deadline", () => {
  const r = exercise(Array(13).fill(404));
  assert.notEqual(r.status, 0);
  assert.equal(r.publishes, 1);
  assert.equal(r.lookups, 13);
  assert.equal(r.sleeps, 11);
});
for (const failure of [401, 403, 429, 500, "network", "mismatch", "wrong-name", "wrong-version", "invalid-json"]) {
  test("fail closed before publication: " + failure, () => {
    const r = exercise([failure]);
    assert.notEqual(r.status, 0);
    assert.equal(r.publishes, 0);
    assert.equal(r.lookups, 1);
    assert.equal(r.sleeps, 0);
  });
  test("fail closed after publication: " + failure, () => {
    const r = exercise([404, failure]);
    assert.notEqual(r.status, 0);
    assert.equal(r.publishes, 1);
    assert.equal(r.lookups, 2);
    assert.equal(r.sleeps, 0);
  });
}
test("failed npm publish is not retried", () => {
  const r = exercise([404], {publishFails: true});
  assert.notEqual(r.status, 0);
  assert.equal(r.publishes, 1);
  assert.equal(r.lookups, 1);
});
test("local digest mismatch aborts before registry access", () => {
  const r = exercise([], {digestMismatch: true});
  assert.notEqual(r.status, 0);
  assert.equal(r.publishes, 0);
  assert.equal(r.lookups, 0);
});
