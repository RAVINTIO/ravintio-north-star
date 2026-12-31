// req-005-pack-version: the pack manifest holds the version that ships (0000111, ADR-0082).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, isSourceRepo, runScript, tempDir } from "./helpers.mjs";

const MANIFEST = "ravintio-north-star/component.yml";

function repo(t, productId) {
  const dir = tempDir(t);
  mkdirSync(join(dir, "ravintio-north-star"));
  writeFileSync(join(dir, "product.yml"), `id: "${productId}"\nversion: "0.53.0"\n`);
  writeFileSync(join(dir, MANIFEST), 'id: "ravintio-north-star"\nversion: "0.18.0"\nlineage:\n  packVersion: "0.189.0"\n');
  return dir;
}
const versions = (dir, ...args) => runScript("scripts/version-files.mjs", args, { cwd: dir });

test("req-005-pack-version: AC-1 the pack repo sets both files, and check finds a difference", (t) => {
  const dir = repo(t, "ravintio-north-star");
  const before = versions(dir, "check");
  assert.equal(before.status, 1);
  assert.match(before.stderr, /component\.yml holds 0\.18\.0/);
  assert.equal(versions(dir, "set", "0.54.0").status, 0);
  const manifest = readFileSync(join(dir, MANIFEST), "utf8");
  assert.match(manifest, /^version: "0\.54\.0"$/m);
  assert.match(manifest, /packVersion: "0\.189\.0"/, "the lineage stays");
  assert.match(readFileSync(join(dir, "product.yml"), "utf8"), /^version: "0\.54\.0"$/m);
  assert.equal(versions(dir, "check").status, 0);
});

test("req-005-pack-version: AC-2 a consumer repo keeps the pack version", (t) => {
  const dir = repo(t, "my-shop");
  const before = readFileSync(join(dir, MANIFEST), "utf8");
  assert.equal(versions(dir, "check").status, 0);
  assert.equal(versions(dir, "set", "1.2.0").status, 0);
  assert.equal(readFileSync(join(dir, MANIFEST), "utf8"), before);
  assert.match(readFileSync(join(dir, "product.yml"), "utf8"), /^version: "1\.2\.0"$/m);
});

test("req-005-pack-version: AC-1 this repo holds one version", (t) => {
  const root = join(PACK, "..");
  if (!isSourceRepo(root)) return t.skip("not the source repo");
  const r = versions(root, "check");
  assert.equal(r.status, 0, r.stderr);
  const rule = readFileSync(join(root, "ravintio-overrides/instructions/pack-version.md"), "utf8");
  assert.match(rule, /version-files\.mjs set \{version\}/, "the override states the rule");
});
