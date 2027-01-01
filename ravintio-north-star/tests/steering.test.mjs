// req-001-steering-notes, req-002-own-words, req-003-digest: the human steers with a note and
// reads the state with one command (0000121, ADR-0091).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PACK, runScript, tempDir } from "./helpers.mjs";

const NOW = "2027-01-02T12:00:00Z";
const ENV = { RAVINTIO_MARK_CLOCK: NOW };
const STEER = "plan/steer.md";
function put(dir, files) {
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
}
const run = (dir, script, ...args) => runScript("scripts/" + script, args, { cwd: dir, env: ENV });
const text = (dir, path) => readFileSync(join(dir, path), "utf8");
const ids = (out) => [...out.matchAll(/^([0-9a-f]{6}): /gm)].map((m) => m[1]);

const ROADMAP = "# Roadmap\n\n## Features\n\n| Order | Feature id | Title | Outcome | Status | PR |\n|---|---|---|---|---|---|\n" +
  "| 1 | 0000001-old | Old | O1: old | shipped | [#1](https://github.com/acme/widget/pull/1) |\n" +
  "| 2 | 0000002-login | Login | O1: people sign in | shipped | [#2](https://github.com/acme/widget/pull/2) |\n" +
  "| 3 | 0000003-pay | Pay | O1: people pay | waiting | - |\n" +
  "| 4 | 0000004-mail | Mail | O1: people get mail | planned | - |\n\n" +
  "## Outcomes\n\n| Id | Outcome | Check |\n|---|---|---|\n| O1 | It works | `node --version` |\n\n## Change log\n\n- x\n";

test("req-001-steering-notes: AC-1 loose lines, bullets, and wrapped lines each count once", (t) => {
  const dir = tempDir(t);
  assert.equal(run(dir, "steer.mjs", "list").status, 0, "no file is no note");
  put(dir, { [STEER]: "Use Postgres, not MySQL\n\n- make the page faster\n  and smaller\n- [ ] add French\n- [x] finished by hand\n  on Monday\nkeep the logo\n\n## Done\n\n- 2027-01-01T09:00:00Z: \"old one\" Did: it\n" });
  const r = run(dir, "steer.mjs", "list");
  assert.equal(r.status, 0);
  assert.equal(ids(r.stdout).length, 4, r.stdout);
  for (const s of ["keep the logo", "Use Postgres, not MySQL", "make the page faster and smaller", "add French"]) assert.ok(r.stdout.includes(": " + s + "\n"), s);
});

test("req-001-steering-notes: a file with a header, a quote, and CRLF line ends reads the same", (t) => {
  const dir = tempDir(t);
  put(dir, { [STEER]: '---\r\ntitle: "Steer"\r\n---\r\n# Steer\r\n\r\n> Write a line under Notes at any time, in your own words.\r\n\r\n## Notes\r\n\r\n- one\r\n- two\r\n\r\n## Done\r\n' });
  assert.equal(ids(run(dir, "steer.mjs", "list").stdout).length, 2);
});

test("req-001-steering-notes: no line of the human gets lost, wherever it stands", (t) => {
  const dir = tempDir(t);
  run(dir, "steer.mjs", "add", "--words", "first");
  run(dir, "steer.mjs", "done", ids(run(dir, "steer.mjs", "list").stdout)[0], "--did", "x");
  writeFileSync(join(dir, STEER), text(dir, STEER) + "- use Postgres\n\n#81 broke the login page\n\n# Stop using MySQL\n\n> quoted wish\n");
  const out = run(dir, "steer.mjs", "list").stdout;
  assert.equal(ids(out).length, 4, out);
  for (const s of ["use Postgres", "#81 broke the login page", "Stop using MySQL", "quoted wish"]) assert.ok(out.includes(s), s);
  assert.ok(!out.includes("first"));
});

test("req-001-steering-notes: a chat message that starts with a tick box stays open", (t) => {
  const dir = tempDir(t);
  const r = run(dir, "steer.mjs", "add", "--words", "[x] marks should be blue");
  assert.equal(r.status, 0, r.stderr);
  assert.match(run(dir, "steer.mjs", "list").stdout, /marks should be blue/);
  assert.equal(run(dir, "steer.mjs", "add", "--words", "2027-01-05T09:00:00Z: start the release").status, 0);
  assert.match(run(dir, "steer.mjs", "list").stdout, /start the release/);
  const before = text(dir, STEER);
  assert.equal(run(dir, "steer.mjs", "add", "--words", "2027-01-05T09:00:00Z: \"x\" Did: y").status, 2);
  assert.equal(text(dir, STEER), before, "a refusal changes no file");
});

test("req-001-steering-notes: the run start and an achieved goal show a note too", (t) => {
  const dir = tempDir(t);
  const north = '---\nstatus: "active"\nspeed: "fast"\n---\n# N\n\n## Goal\n\nx\n';
  put(dir, { [STEER]: "- prefer small pages\n", "plan/roadmap.md": ROADMAP, "plan/north-star.md": north });
  const r = run(dir, "run-start.mjs", "0000004-mail");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /prefer small pages/);
  writeFileSync(join(dir, "plan/north-star.md"), north.replace("active", "achieved"));
  assert.match(run(dir, "resume-detect.mjs").stdout, /^steering notes: 1$/m);
});

test("req-001-steering-notes: AC-3 add and done keep every other note", (t) => {
  const dir = tempDir(t);
  assert.equal(run(dir, "steer.mjs", "add", "--words", "first\n## Done\nthing").status, 0);
  run(dir, "steer.mjs", "add", "--words", "second");
  const [one] = ids(run(dir, "steer.mjs", "list").stdout);
  const r = run(dir, "steer.mjs", "done", one, "--did", "added row 5");
  assert.equal(r.status, 0, r.stderr);
  const left = run(dir, "steer.mjs", "list").stdout;
  assert.ok(left.includes("second") && !left.includes("first"));
  const done = text(dir, STEER).split("## Done")[1] + text(dir, STEER).split("## Done").slice(2).join("");
  assert.match(done, /2027-01-02T12:00:00Z/);
  assert.match(done, /added row 5/);
  assert.equal(run(dir, "steer.mjs", "done", one, "--did", "again").status, 2);
  assert.equal(run(dir, "steer.mjs", "done", ids(left)[0]).status, 2, "done needs --did");
});

test("req-001-steering-notes: a symlink is refused", (t) => {
  const dir = tempDir(t);
  put(dir, { "plan/x": "", "secret.txt": "- s\n" });
  symlinkSync(join(dir, "secret.txt"), join(dir, STEER));
  assert.equal(run(dir, "steer.mjs", "list").status, 2);
});

test("req-001-steering-notes: AC-2 each loop script prints an open note", (t) => {
  const dir = tempDir(t);
  put(dir, { [STEER]: "- prefer small pages\n", "plan/roadmap.md": ROADMAP, "plan/north-star.md": '---\nstatus: "active"\n---\n# N\n\n## Goal\n\nx\n' });
  run(dir, "build-log-phase.mjs", "init", "0000004-mail");
  const open = run(dir, "build-log-phase.mjs", "open", "0", "--skills", "s");
  assert.match(open.stdout, /prefer small pages/);
  assert.match(open.stdout, /north-star-steering\.md/);
  assert.match(run(dir, "build-log-phase.mjs", "next", "0", "--skills", "s").stdout, /prefer small pages/);
  const next = run(dir, "decision-queue.mjs", "next");
  assert.match(next.stdout, /^next 0000004-mail$/m);
  assert.match(next.stdout, /prefer small pages/);
  const resume = run(dir, "resume-detect.mjs");
  assert.match(resume.stdout, /^steering notes: 1$/m);
  assert.ok(!resume.stdout.includes("prefer"), "resume detection prints no file text");
});

test("req-001-steering-notes: achieve refuses while a note is open", (t) => {
  const dir = tempDir(t);
  put(dir, { [STEER]: "- one more thing\n", "plan/roadmap.md": ROADMAP.replace("waiting", "shipped").replace("planned", "shipped"), "plan/north-star.md": '---\nstatus: "active"\n---\n# N\n\n## Goal\n\nx\n' });
  const r = run(dir, "goal-check.mjs", "achieve");
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(text(dir, "plan/north-star.md"), /status: "active"/);
  rmSync(join(dir, STEER));
  put(dir, { "other.md": "- x\n" });
  symlinkSync(join(dir, "other.md"), join(dir, STEER));
  assert.equal(run(dir, "goal-check.mjs", "achieve").status, 1, "a symlink");
});

test("req-002-own-words: AC-1 the words of the human never fail the prose check", (t) => {
  const dir = tempDir(t);
  spawnSync("git", ["init", "-q"], { cwd: dir });
  put(dir, { [STEER]: "- the page was broken by someone; simply fix it!\n", "plan/decisions.md": "## D-001: a\n\n- **Answer:** it was approved; go!\n", "plan/state/prose-baseline.json": "{}" });
  spawnSync("git", ["add", "-A"], { cwd: dir });
  const r = run(dir, "prose-check.mjs", "check");
  assert.ok(!/steer\.md|decisions\.md/.test(r.stdout + r.stderr), r.stdout + r.stderr);
});

test("req-002-own-words: AC-2 the agent's question passes the prose check first", (t) => {
  const dir = tempDir(t);
  put(dir, { "plan/roadmap.md": ROADMAP });
  const ask = (q) => run(dir, "decision-queue.mjs", "ask", "0000004-mail", "--kind", "other", "--question", q, "--options", "A: one | B: two", "--recommend", "A: cheap");
  assert.equal(ask("The mail host was chosen by nobody").status, 2);
  assert.equal(existsSync(join(dir, "plan/decisions.md")), false);
  assert.equal(ask("Which mail host fits?").status, 0);
});

function shipped(t) {
  const dir = tempDir(t);
  const log = (id, pr, at) => "# Build Log - " + id + "\n\n- Merged: PR #" + pr + " (" + at + ")\n";
  put(dir, {
    "plan/roadmap.md": ROADMAP,
    "plan/_archive/0000001-old-2026-12-20/build-log.md": log("0000001-old", 1, "2026-12-20T10:00:00Z"),
    "plan/_archive/0000002-login-2027-01-02/build-log.md": log("0000002-login", 2, "2027-01-02T09:00:00Z"),
    "plan/_archive/0000002-login-2027-01-02/independent-review.md": "# R\n\n**Verdict:** clear\n\n| ID | Severity | Location | Finding | Proof | Status |\n|---|---|---|---|---|---|\n| F-01 | high | a | b | c | fixed |\n| F-02 | low | a | Old sessions stay open | c | accepted |\n",
    "plan/_archive/0000002-login-2027-01-02/security-report.md": "| ID | Severity | Category | Component | Description | Recommendation | Status |\n|---|---|---|---|---|---|---|\n| S-001 | medium | auth | x | No lock after bad passwords | y | accepted |\n| S-002 | low | auth | x | Gone | y | mitigated |\n",
    "plan/changelog/0000002-login-2027-01-02.md": "# C\n\n## Deviations\n\n- Used cookies in place of tokens.\n\n## Validation results\n\n- ok\n",
    "docs/adr/0009-sign-in.md": "---\ntitle: x\n---\n# ADR-0009 - Sign-in\n\n**Feature:** 0000002-login\n**Decided by:** agent\n",
    "plan/decisions.md": "## D-001: Which payment host?\n\n- **Row:** `0000003-pay`\n- **Kind:** other\n- **Options:** A: one | B: two\n- **Recommended:** A: cheap\n- **Answer:**\n",
  });
  return dir;
}
test("req-003-digest: AC-1 to AC-3 one page says what waits, what to review, and what shipped", (t) => {
  const dir = shipped(t);
  const r = run(dir, "digest.mjs");
  assert.equal(r.status, 0, r.stderr);
  const part = (name) => r.stdout.split("## " + name)[1].split("\n## ")[0];
  assert.match(part("Waits for the human"), /D-001.*Which payment host\?[\s\S]*A: one/);
  assert.match(part("Worth a look"), /0009-sign-in\.md/);
  for (const s of ["Old sessions stay open", "No lock after bad passwords", "Used cookies"]) assert.ok(part("Worth a look").includes(s), s);
  assert.ok(!part("Worth a look").includes("Gone"));
  assert.match(part("Shipped"), /0000002-login.*pull\/2/);
  assert.ok(!part("Shipped").includes("0000001-old"));
  assert.match(part("Next"), /0000004-mail/);
  assert.ok(!run(dir, "digest.mjs", "--since", "1h").stdout.includes("Used cookies"));
  assert.match(run(dir, "digest.mjs", "--since", "20d").stdout, /0000001-old/);
  assert.match(run(dir, "digest.mjs", "--since", "2026-12-19").stdout, /0000001-old/);
  assert.equal(run(dir, "digest.mjs", "--since", "soon").status, 2);
});

test("req-003-digest: it reads the verdict, names each ADR, and shows an answered row", (t) => {
  const dir = shipped(t);
  const review = "plan/_archive/0000002-login-2027-01-02/independent-review.md";
  writeFileSync(join(dir, review), text(dir, review).replace("clear", "findings open"));
  assert.match(run(dir, "digest.mjs").stdout, /[Vv]erdict: findings open/);
  rmSync(join(dir, review));
  assert.match(run(dir, "digest.mjs").stdout, /0000002-login.*\n(.*\n)*.*0009-sign-in\.md/);
  writeFileSync(join(dir, "plan/decisions.md"), text(dir, "plan/decisions.md").replace("**Answer:**", "**Answer:** A"));
  assert.match(run(dir, "digest.mjs").stdout.split("## Next")[1], /0000003-pay.*answer/);
});

test("req-002-own-words: the write hook skips the same files", () => {
  const line = (f) => /SCOPE_SKIP_FILES = (.*)$/m.exec(readFileSync(join(PACK, f), "utf8"))[1];
  assert.equal(line("hooks/enforcement/prose-on-write.mjs"), line("scripts/prose-check.mjs"));
});

test("req-003-digest: a quiet window says so, and no roadmap exits 2", (t) => {
  const dir = tempDir(t);
  assert.equal(run(dir, "digest.mjs").status, 2);
  put(dir, { "plan/roadmap.md": ROADMAP.replace("waiting", "planned") });
  const r = run(dir, "digest.mjs");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /## Waits for the human\n\nNothing/);
});

test("req-003-digest: the loop skill and the README name both commands", () => {
  const skill = readFileSync(join(PACK, "skills/ravintio-north-star/SKILL.md"), "utf8");
  const ref = readFileSync(join(PACK, "skills/ravintio-north-star/references/north-star-steering.md"), "utf8");
  const readme = readFileSync(join(PACK, "README.md"), "utf8");
  for (const s of [skill, readme]) assert.match(s, /digest\.mjs/);
  assert.match(readme, /plan\/steer\.md/);
  assert.match(skill, /north-star-steering\.md/);
  assert.match(ref, /Hard Limit/);
});
