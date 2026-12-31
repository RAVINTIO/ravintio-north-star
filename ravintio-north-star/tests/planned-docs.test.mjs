// req-003-planned-docs: the plan names each living doc that a planned file triggers
// (0000112, ADR-0083).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { runScript, tempDir } from "./helpers.mjs";

const manifest = (doc, globs) => `doc: ${doc}\ntype: explanation\nscope: A doc.\nout_of_scope:\n  - "None."\nsections:\n  - "Use"\nlimits:\n  words: 800\n  list_items: 20\nowner: ravintio-implement\nupdate_when:\n${globs.map((g) => `  - "${g}"`).join("\n")}\n`;

function repo(t, rows, { manifests = true } = {}) {
  const dir = tempDir(t);
  mkdirSync(join(dir, "plan/current"), { recursive: true });
  mkdirSync(join(dir, "docs/manifest"), { recursive: true });
  if (manifests) {
    writeFileSync(join(dir, "docs/manifest/overview.md.yml"), manifest("docs/overview.md", ["ravintio-north-star/skills/**", "src/**"]));
    writeFileSync(join(dir, "docs/manifest/index.md.yml"), manifest("docs/index.md", ["docs/adr/**"]));
  } else rmSync(join(dir, "docs"), { recursive: true });
  writeFileSync(join(dir, "plan/current/execution-plan.md"), `# Execution Plan - demo\n\n## Branch-point reads\n\n| File | Commit read | Unit |\n|------|-------------|------|\n${rows.map((f) => `| \`${f}\` | abc1234 | U1 |`).join("\n")}\n\n## Concurrency plan\n\nNone.\n`);
  return runScript("scripts/consistency-check.mjs", ["plan/current"], { cwd: dir }).stdout;
}

test("req-003-planned-docs: AC-1 the check names a triggered doc that the plan leaves out", (t) => {
  const out = repo(t, ["skills/ravintio-ship/SKILL.md"]);
  assert.match(out, /execution-plan\.md: skills\/ravintio-ship\/SKILL\.md triggers docs\/overview\.md, which the plan does not name/);
  assert.doesNotMatch(out, /docs\/index\.md/);
});

test("req-003-planned-docs: AC-1 a full path and a proposed ADR trigger their docs", (t) => {
  assert.match(repo(t, ["src/app/main.js"]), /src\/app\/main\.js triggers docs\/overview\.md/);
  assert.match(repo(t, ["docs/adr/0001-x.md"]), /triggers docs\/index\.md/);
});

test("req-003-planned-docs: AC-2 a named doc gives no finding", (t) => {
  assert.doesNotMatch(repo(t, ["skills/ravintio-ship/SKILL.md", "docs/overview.md"]), /triggers/);
});

test("req-003-planned-docs: AC-3 a repo with no manifests gives no finding", (t) => {
  assert.doesNotMatch(repo(t, ["skills/ravintio-ship/SKILL.md"], { manifests: false }), /triggers/);
});
