import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

const stable = /^[0-9]+\.[0-9]+\.[0-9]+$/;
const oid = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
const digest = /^[a-f0-9]{64}$/;
const registry = "https://registry.npmjs.org";
const name = "@unownone/destiny";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const [command, version, ...args] = process.argv.slice(2);
if (!stable.test(version ?? "")) throw Error("Expected a stable version");
if (command === "source") {
  const [mode] = args;
  if (mode === "historical") {
    const entry = JSON.parse(readFileSync("scripts/npm-backfill.json", "utf8"))[version];
    if (!entry || entry.tag !== "v" + version || !oid.test(entry.commit) || !digest.test(entry.sha256 ?? "") || entry.licenseReviewed !== true) {
      throw Error("Historical version not approved with original artifact checksum and licensing review");
    }
    const actual = git("rev-parse", "refs/tags/" + entry.tag + "^{commit}");
    if (actual !== entry.commit) throw Error("Historical tag changed");
    console.log(actual);
  } else if (mode === "release") {
    if (process.env.GITHUB_REF !== "refs/tags/v" + version) throw Error("Only a matching release tag may publish");
    const commit = git("rev-parse", "HEAD");
    if (git("rev-parse", "refs/tags/v" + version + "^{commit}") !== commit) throw Error("Tag does not match checkout");
    execFileSync("git", ["merge-base", "--is-ancestor", commit, "refs/remotes/origin/main"]);
    console.log(commit);
  } else throw Error("Invalid mode");
} else if (command === "manifest") {
  const manifest = JSON.parse(readFileSync("package.json", "utf8"));
  if (manifest.name !== name || manifest.version !== version) throw Error("Package identity mismatch");
} else if (command === "registry") {
  const [archive] = args;
  const response = await fetch(registry + "/" + encodeURIComponent(name) + "/" + version);
  if (response.status === 404) {
    console.log("missing");
  } else {
    if (!response.ok) throw Error("Registry lookup failed: " + response.status);
    const metadata = await response.json();
    const hashes = "sha512-" + createHash("sha512").update(readFileSync(archive)).digest("base64");
    if (metadata.name !== name || metadata.version !== version || metadata.dist?.integrity !== hashes) throw Error("Published version differs from tested artifact; refusing replacement");
    console.log("identical");
  }
} else throw Error("Unknown command");
