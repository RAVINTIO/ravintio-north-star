// Marker lines hold the time of a real check, and log lines hold no typed time
// (feature 0000111, ADR-0082).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, utimesSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, runScript, tempDir } from "./helpers.mjs";

const MARK = "scripts/build-log-mark.mjs";
const PHASE = "scripts/build-log-phase.mjs";
const LOG = "# Build Log\n\n### P2: Implement\n\n| Field | Value |\n|-------|-------|\n| Start | `2026-12-31T06:00:00Z` |\n| End | `pending` |\n";
const exit = (code) => [process.execPath, "-e", `console.log("ran"); process.exit(${code})`];

function logFile(t, text = LOG) {
  const file = join(tempDir(t), "build-log.md");
  writeFileSync(file, text);
  return file;
}
const mark = (file, args, check = []) => runScript(MARK, [...args, "--log", file, ...(check.length ? ["--", ...check] : [])]);
const read = (file) => readFileSync(file, "utf8");

test("req-001-true-markers: AC-1 GREEN runs the check and logs only a pass", (t) => {
  const file = logFile(t);
  const none = mark(file, ["GREEN", "U1"]);
  assert.equal(none.status, 2);
  assert.match(none.stderr, /GREEN needs its check: .* GREEN \{unit\} -- \{command\}/);
  const fail = mark(file, ["GREEN", "U1"], exit(3));
  assert.equal(fail.status, 1);
  assert.match(fail.stderr, /the check of U1 failed with exit code 3/);
  assert.match(fail.stderr, /ran/);
  const missing = mark(file, ["GREEN", "U1"], ["no-such-program-0000111"]);
  assert.equal(missing.status, 2);
  assert.equal(read(file), LOG);
  const pass = mark(file, ["GREEN", "U1", "--class", "code"], exit(0));
  assert.equal(pass.status, 0, pass.stderr);
  assert.match(read(file), /- GREEN: U1 \(code, [\dT:-]+Z\)\n$/);
});

test("req-001-true-markers: AC-1 the marker takes the time after the check", (t) => {
  const file = logFile(t);
  const before = Date.now();
  assert.equal(mark(file, ["GREEN", "U1"], [process.execPath, "-e", "setTimeout(() => {}, 1500)"]).status, 0);
  const time = Date.parse(read(file).match(/GREEN: U1 \(([^)]+)\)/)[1]);
  assert.ok(time >= before + 500, "the time is the end of the check");
});

test("req-001-true-markers: AC-1 RED refuses a check that passes, and needs none", (t) => {
  const file = logFile(t);
  const pass = mark(file, ["RED", "U1"], exit(0));
  assert.equal(pass.status, 1);
  assert.match(pass.stderr, /the check of U1 passed/);
  assert.equal(read(file), LOG);
  assert.equal(mark(file, ["RED", "U1"], exit(1)).status, 0);
  assert.equal(mark(file, ["RED", "U2"]).status, 0);
  assert.match(read(file), /- RED: U1 .*\n- RED: U2 /);
});

test("req-001-true-markers: AC-2 eight writers lose no line", async (t) => {
  const file = logFile(t);
  const jobs = Array.from({ length: 8 }, (_, i) => new Promise((done) => {
    const args = i % 2
      ? [join(PACK, PHASE), "line", `Note ${i}`, "--log", file]
      : [join(PACK, MARK), "RED", `U${i}`, "--log", file];
    spawn(process.execPath, args).on("exit", done);
  }));
  assert.deepEqual(await Promise.all(jobs), Array(8).fill(0));
  const text = read(file);
  for (let i = 0; i < 8; i++) assert.match(text, new RegExp(i % 2 ? `- Note ${i} ` : `- RED: U${i} `));
  assert.ok(!existsSync(`${file}.lock`), "the lock is gone");
});

test("req-001-true-markers: AC-2 an old lock gives way, and a refusal frees its own lock", (t) => {
  const file = logFile(t);
  mkdirSync(`${file}.lock`);
  const old = new Date(Date.now() - 60000);
  utimesSync(`${file}.lock`, old, old);
  assert.equal(mark(file, ["RED", "U1"]).status, 0);
  assert.equal(mark(file, ["Done", "U9", "--class", "code", "--tier", "inline", "--effort", "none"]).status, 2);
  assert.ok(!existsSync(`${file}.lock`));
});

test("req-001-true-markers: AC-3 a docs unit needs GREEN and no RED", (t) => {
  const done = ["Done", "U4", "--class", "docs", "--tier", "inline", "--effort", "none"];
  const file = logFile(t);
  assert.equal(mark(file, done).status, 2, "GREEN is still needed");
  assert.equal(mark(file, ["GREEN", "U4", "--class", "docs"], exit(0)).status, 0);
  const r = mark(file, done);
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(runScript("scripts/build-log-check.mjs", [file]).stdout, /Unit U4/);
  writeFileSync(file, read(file).replaceAll("(docs, ", "(code, "));
  assert.match(runScript("scripts/build-log-check.mjs", [file]).stdout, /Unit U4: .*no .*RED/);
});

test("req-002-typed-times: AC-1 a typed time exits 2 and changes nothing", (t) => {
  const file = logFile(t);
  for (const text of ["U1 went RED at 06:32:50 UTC", "Started 2026-12-31T06:32Z", "Read at 2026-12-31 06:32", "From `06:31` on"]) {
    const r = runScript(PHASE, ["line", text, "--log", file]);
    assert.equal(r.status, 2, text);
    assert.match(r.stderr, /typed time/);
  }
  assert.equal(mark(file, ["RED", "U1 at 06:32"]).status, 2);
  assert.equal(runScript(PHASE, ["next", "2", "--skills", "x", "--notes", "from 06:32", "--log", file]).status, 2);
  assert.equal(read(file), LOG);
});

test("req-002-typed-times: AC-2 other numbers pass", (t) => {
  const file = logFile(t);
  for (const text of ["Version 0.53.0 of 2026-12-31", "See a.test.mjs:12 and b.mjs:10:30", "The ratio is 3:1"]) {
    const r = runScript(PHASE, ["line", text, "--log", file]);
    assert.equal(r.status, 0, text + r.stderr);
  }
});

test("req-001-true-markers: the rules give each builder its own markers", () => {
  const std = readFileSync(join(PACK, "standards/agent-dispatch-standards.md"), "utf8");
  const bundle = std.split("rule: ob-bundle-branch")[1].split("\n")[0];
  assert.match(bundle, /Each subagent logs its own `RED` and `GREEN`/);
  for (const f of ["skills/ravintio-implement/SKILL.md", "skills/ravintio-orchestrator/references/orchestrator-light-discovery.md", "standards/agent-dispatch-standards.md"]) {
    assert.match(readFileSync(join(PACK, f), "utf8"), /GREEN \{unit\}[^`]* -- \{(check )?command\}/, f);
  }
});
