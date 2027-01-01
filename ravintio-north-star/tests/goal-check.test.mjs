// req-001-proven-goal, req-002-traced-rows, req-003-opening-brief: the loop proves its goal
// before it reports achieved (0000118, ADR-0088).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, runScript, tempDir } from "./helpers.mjs";

const NODE = '"' + process.execPath + '"';
const OK = NODE + ' -e "process.exit(0)"';
const BAD = NODE + ' -e "console.log(42); process.exit(1)"';
const code = (c) => String.fromCharCode(96) + c + String.fromCharCode(96);

function repo(t, { outcomes = [["O1", "It works", code(OK)]], rows = [["0000001-demo", "O1: a demo", "planned"]], north = "" } = {}) {
  const dir = tempDir(t);
  mkdirSync(join(dir, "plan"), { recursive: true });
  writeFileSync(join(dir, "plan/north-star.md"), "---\nstatus: \"active\"\n---\n# North Star\n\n## Goal\n\nA demo.\n" + north);
  const table = outcomes.length ? "## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n" + outcomes.map((o) => "| " + o.join(" | ") + " |\n").join("") + "\n" : "";
  writeFileSync(join(dir, "plan/roadmap.md"), "# Roadmap\n\n## Features\n\n| Order | Feature id | Title | Outcome | Status | PR |\n|--|--|--|--|--|--|\n" + rows.map(([id, o, s], i) => "| " + (i + 1) + " | " + id + " | Demo | " + o + " | " + s + " | - |\n").join("") + "\n" + table + "## Change log\n");
  return dir;
}
const goal = (dir, ...args) => runScript("scripts/goal-check.mjs", args, { cwd: dir });
const status = (dir) => readFileSync(join(dir, "plan/north-star.md"), "utf8").match(/^status: "(\w+)"$/m)[1];

test("req-001-proven-goal: AC-1 achieve sets the status after each check passes", (t) => {
  const dir = repo(t);
  const r = goal(dir, "achieve");
  assert.equal(r.status, 0, r.stderr + r.stdout);
  assert.match(r.stdout, /^O1 passed/m);
  assert.equal(status(dir), "achieved");
});

test("req-001-proven-goal: AC-2 a failed check keeps the status active and names the outcome", (t) => {
  const dir = repo(t, { outcomes: [["O1", "It works", code(OK)], ["O2", "It adds", code(BAD)]] });
  const r = goal(dir, "achieve");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /^O2 failed \(exit 1\): It adds$/m);
  assert.match(r.stdout, /42/);
  assert.equal(status(dir), "active");
});

test("req-001-proven-goal: AC-3 a human outcome is unproven, and achieve says so", (t) => {
  const dir = repo(t, { outcomes: [["O1", "It works", code(OK)], ["O2", "It looks calm", "human"]] });
  const r = goal(dir, "run");
  assert.equal(r.status, 3);
  assert.match(r.stdout, /^O2 unproven: It looks calm$/m);
  assert.equal(status(dir), "active");
  assert.equal(goal(dir, "achieve").status, 3);
  assert.equal(status(dir), "achieved");
});

test("req-001-proven-goal: a check that runs too long fails", (t) => {
  const dir = repo(t, { outcomes: [["O1", "It ends", code(NODE + ' -e "setTimeout(()=>{}, 20000)"')]] });
  const r = goal(dir, "run", "--timeout", "1");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /^O1 failed \(no end after 1s\)/m);
});

test("req-001-proven-goal: a check may hold an escaped pipe", (t) => {
  const dir = repo(t, { outcomes: [["O1", "It pipes", code(NODE + ' -e "process.exit(0 \\| 0)"')]] });
  assert.equal(goal(dir, "run").status, 0);
});

test("req-001-proven-goal: no outcomes exits 2 and changes nothing", (t) => {
  const dir = repo(t, { outcomes: [] });
  const r = goal(dir, "achieve");
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no outcomes/);
  assert.equal(status(dir), "active");
});

test("req-002-traced-rows: AC-1 an open row with no outcome is a finding, and a shipped one is not", (t) => {
  const dir = repo(t, { rows: [["0000001-old", "old work", "shipped"], ["0000002-demo", "O1: a demo", "planned"], ["0000003-stray", "a stray idea", "planned"], ["0000004-wrong", "O9: gone", "active"]] });
  const r = goal(dir, "lint");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /0000003-stray names no outcome/);
  assert.match(r.stdout, /0000004-wrong names O9, which does not exist/);
  assert.doesNotMatch(r.stdout, /0000001-old/);
});

test("req-002-traced-rows: AC-2 a missing, trivial, or repeated check is a finding", (t) => {
  for (const weak of ["true", ":", "exit 0", "echo ok", "npm test || true"]) {
    const dir = repo(t, { outcomes: [["O1", "It works", code(weak.replace(/\|/g, "\\|"))]] });
    const r = goal(dir, "lint");
    assert.equal(r.status, 1, weak);
    assert.match(r.stdout, /O1 has a check that proves nothing/, weak);
  }
  const dir = repo(t, { outcomes: [["O1", "It works", ""], ["O1", "Again", code(OK)], ["O2", "Alone", code(OK)]] });
  const r = goal(dir, "lint");
  assert.match(r.stdout, /O1 has no check/);
  assert.match(r.stdout, /O1 appears twice/);
  assert.match(r.stdout, /no row serves O2/);
});

test("req-002-traced-rows: AC-3 a matching roadmap is clean, and the human's outcomes count", (t) => {
  assert.match(goal(repo(t), "lint").stdout, /^goal-check: clean$/m);
  const dir = repo(t, { outcomes: [], north: "\n## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n| O1 | It works | " + code(OK) + " |\n" });
  assert.equal(goal(dir, "lint").status, 0);
  assert.equal(goal(dir, "run").status, 0);
});

test("req-003-opening-brief: AC-1 the loop prints the brief, does not wait, and proves the goal at the end", () => {
  const skill = readFileSync(join(PACK, "skills/ravintio-north-star/SKILL.md"), "utf8");
  assert.match(skill, /opening brief/);
  const ref = readFileSync(join(PACK, "skills/ravintio-north-star/references/north-star-roadmap.md"), "utf8");
  const brief = ref.slice(ref.indexOf("## Opening brief"));
  assert.ok(ref.includes("## Opening brief"));
  assert.match(brief, /never wait/i);
  assert.match(brief, /assumption/);
  const step6 = skill.slice(skill.indexOf("### Step 6"));
  assert.match(step6, /goal-check\.mjs achieve/);
  for (const f of ["templates/roadmap.template.md", "templates/north-star.template.md"]) assert.match(readFileSync(join(PACK, f), "utf8"), /^## Outcomes$/m, f);
  assert.ok(existsSync(join(PACK, "scripts/goal-check.mjs")));
});
