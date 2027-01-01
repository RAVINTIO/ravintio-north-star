// req-001-cap-room and req-004-prose-command: one script holds the size caps, and the run
// start warns about a tight one (0000112, ADR-0083).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, runScript, tempDir } from "./helpers.mjs";

const manifest = (words) => `doc: docs/guide.md\ntype: explanation\nscope: A guide.\nout_of_scope:\n  - "None."\nsections:\n  - "Use"\nlimits:\n  words: ${words}\n  list_items: 20\nowner: ravintio-implement\nupdate_when:\n  - "src/**"\n`;

function repo(t, { words = 95, limit = 100, body = 1000 } = {}) {
  const dir = tempDir(t);
  for (const d of ["docs/manifest", "ravintio-north-star/skills/ravintio-ship", "ravintio-north-star/templates", "plan"]) mkdirSync(join(dir, d), { recursive: true });
  writeFileSync(join(dir, "docs/manifest/guide.md.yml"), manifest(limit));
  writeFileSync(join(dir, "docs/guide.md"), `# Guide\n\n${"word ".repeat(words - 1)}\n`);
  writeFileSync(join(dir, "ravintio-north-star/skills/ravintio-ship/SKILL.md"), "x".repeat(body));
  writeFileSync(join(dir, "ravintio-north-star/templates/standard-boot.md"), "x".repeat(100));
  return dir;
}
const caps = (dir, ...args) => runScript("scripts/size-caps.mjs", args, { cwd: dir });

test("req-001-cap-room: AC-1 each capped text has a line with its room", (t) => {
  const r = caps(repo(t, { words: 80 }));
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^all skill bodies: 1,000 of 62,100 characters, room 61,100$/m);
  assert.match(r.stdout, /^six main skill bodies: 1,000 of 53,286 characters, room 52,286$/m);
  assert.match(r.stdout, /^ravintio-north-star\/templates\/standard-boot\.md: 100 of 4,100 characters, room 4,000$/m);
  assert.match(r.stdout, /^docs\/guide\.md: 80 of 100 words, room 20$/m);
});

test("req-001-cap-room: AC-2 --low prints only a text with less than 5% room", (t) => {
  assert.equal(caps(repo(t, { words: 80 }), "--low").stdout, "");
  const r = caps(repo(t, { words: 97 }), "--low");
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "docs/guide.md: 97 of 100 words, room 3\n");
});

test("req-001-cap-room: AC-2 the run start prints a Size line for a tight text", (t) => {
  const dir = repo(t, { words: 97 });
  writeFileSync(join(dir, "plan/roadmap.md"), "# Roadmap\n\n| Order | Feature id | Title | Outcome | Status | PR |\n|--|--|--|--|--|--|\n| 1 | 0000999-demo | Demo | A demo | planned | - |\n\n## Change log\n");
  const r = runScript("scripts/run-start.mjs", ["0000999-demo"], { cwd: dir, env: { RAVINTIO_MARK_CLOCK: "2026-12-06T06:00:00Z" } });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^Size: docs\/guide\.md: 97 of 100 words, room 3$/m);
  assert.doesNotMatch(r.stdout, /Size: all skill/);
});

test("req-004-draft-and-size-fixes: AC-3 a text with exactly 5% room counts as low", (t) => {
  assert.equal(caps(repo(t, { words: 95 }), "--low").stdout, "docs/guide.md: 95 of 100 words, room 5\n");
});

test("req-001-cap-room: AC-3 a text over its cap exits 1", (t) => {
  const r = caps(repo(t, { words: 103 }));
  assert.equal(r.status, 1);
  assert.match(r.stdout, /^docs\/guide\.md: 103 of 100 words, over by 3$/m);
});

test("req-001-cap-room: a repo with no docs manifests and no pack folder prints nothing", (t) => {
  const r = caps(tempDir(t));
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, "");
});

test("req-004-prose-command: AC-1 the implement skill names the prose command", () => {
  const body = readFileSync(join(PACK, "skills/ravintio-implement/SKILL.md"), "utf8");
  assert.match(body, /node ravintio-north-star\/scripts\/prose-check\.mjs check --files \{changed docs\}/);
});
