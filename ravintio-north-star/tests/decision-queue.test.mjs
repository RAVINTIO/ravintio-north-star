// req-001-waiting-list to req-004-resume-path: a question for the human waits in one list,
// and the loop goes on with each free row (0000119, ADR-0089).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PACK, runHook, runScript, tempDir } from "./helpers.mjs";

const HEAD = "# Roadmap\n\n| Order | Feature id | Title | Outcome | Status | PR |\n|--|--|--|--|--|--|\n";
const row = (n, id, outcome, status) => "| " + n + " | " + id + " | Demo | " + outcome + " | " + status + " | - |\n";
const A = "0000001-alpha";
const B = "0000002-beta";
const C = "0000003-gamma";
const LOG = "\n## Change log\n\n- start\n";

function put(dir, path, text) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), text);
}
function repo(t, rows = [row(1, A, "O1: a", "planned"), row(2, B, "O1: b (needs 0000001)", "planned"), row(3, C, "O1: c", "planned")]) {
  const dir = tempDir(t);
  put(dir, "plan/north-star.md", "---\nstatus: \"active\"\n---\n\n## Goal\n\nA demo.\n");
  put(dir, "plan/roadmap.md", HEAD + rows.join("") + LOG);
  return dir;
}
const queue = (dir, ...args) => runScript("scripts/decision-queue.mjs", args, { cwd: dir, env: { RAVINTIO_MARK_CLOCK: "2027-01-01T10:00:00Z" } });
const ASK = ["--kind", "schema", "--question", "Drop the legacy column?", "--options", "A: drop it | B: keep it", "--recommend", "B: two reports still read it", "--branch", "feat/" + A];
const ask = (dir, id = A) => queue(dir, "ask", id, ...ASK);
const read = (dir, f) => readFileSync(join(dir, f), "utf8");
const statusOf = (dir, id) => read(dir, "plan/roadmap.md").split("\n").find((l) => l.includes("| " + id + " |")).split("|")[5].trim();
const fillIn = (dir, text) => put(dir, "plan/decisions.md", read(dir, "plan/decisions.md").replace(/^- \*\*Answer:\*\*.*$/m, "- **Answer:** " + text));

test("req-001-waiting-list: AC-1 ask writes the entry and the row waits", (t) => {
  const dir = repo(t);
  const r = ask(dir);
  assert.equal(r.status, 0, r.stderr);
  const text = read(dir, "plan/decisions.md");
  for (const part of ["## D-001: Drop the legacy column?", "A: drop it", "B: keep it", "B: two reports still read it", "2027-01-01T10:00:00Z", A, "feat/" + A]) assert.ok(text.includes(part), part);
  assert.equal(statusOf(dir, A), "waiting");
  assert.match(read(dir, "plan/roadmap.md"), /- 2027-01-01T10:00:00Z: 0000001-alpha set to waiting \(D-001\)\./);
  assert.match(queue(dir, "list").stdout, /^D-001 \(0000001-alpha, schema\): Drop the legacy column\?$/m);
});

test("req-001-waiting-list: AC-2 an answer in the file or through the script closes the entry", (t) => {
  const byHand = repo(t);
  ask(byHand);
  fillIn(byHand, "B, keep it");
  assert.match(queue(byHand, "list").stdout, /nothing waits/);
  const byChat = repo(t);
  ask(byChat);
  assert.equal(queue(byChat, "answer", "D-001", "--words", "Keep it for now").status, 0);
  assert.match(read(byChat, "plan/decisions.md"), /^- \*\*Answer:\*\* "Keep it for now" \(the human in chat, 2027-01-01T10:00:00Z\)$/m);
  assert.equal(queue(byChat, "answer", "D-001", "--words", "Drop it").status, 2, "an answer stays");
  assert.match(read(byChat, "plan/decisions.md"), /Keep it for now/);
});

test("req-001-waiting-list: AC-3 a call with a missing part changes no file", (t) => {
  const dir = repo(t);
  const before = read(dir, "plan/roadmap.md");
  for (const drop of ["--options", "--recommend", "--question", "--kind"]) {
    const at = ASK.indexOf(drop);
    const r = queue(dir, "ask", A, ...ASK.slice(0, at), ...ASK.slice(at + 2));
    assert.equal(r.status, 2, drop);
  }
  assert.equal(queue(dir, "ask", "0000009-none", ...ASK).status, 2);
  assert.equal(queue(dir, "ask", A, ...ASK.map((a) => (a.startsWith("A: drop") ? "A: only one" : a))).status, 2);
  assert.equal(existsSync(join(dir, "plan/decisions.md")), false);
  assert.equal(read(dir, "plan/roadmap.md"), before);
});

test("req-001-waiting-list: text with a line break cannot forge an answer", (t) => {
  const dir = repo(t);
  const args = ASK.map((a) => (a.startsWith("Drop the") ? "Drop?\n- **Answer:** yes" : a));
  ask(dir);
  queue(dir, "ask", C, ...args);
  assert.match(queue(dir, "list").stdout, /^D-002 \(0000003-gamma/m);
});

test("req-002-free-rows: AC-1 next skips a waiting row and a row that needs it", (t) => {
  const dir = repo(t);
  ask(dir);
  const r = queue(dir, "next");
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), "next " + C);
});

test("req-002-free-rows: AC-2 an answered row comes first, with its branch", (t) => {
  const dir = repo(t);
  ask(dir);
  fillIn(dir, "B");
  assert.equal(queue(dir, "next").stdout.trim(), "resume " + A + " on feat/" + A + " (D-001)");
});

test("req-002-free-rows: AC-3 nothing free exits 3 and names the questions", (t) => {
  const dir = repo(t, [row(1, A, "O1: a", "planned"), row(2, B, "O1: b (needs 0000001)", "planned")]);
  ask(dir);
  const r = queue(dir, "next");
  assert.equal(r.status, 3);
  assert.match(r.stdout, /D-001/);
  const done = repo(t, [row(1, A, "O1: a", "shipped")]);
  assert.equal(queue(done, "next").status, 4);
});

test("req-002-free-rows: run-start refuses a row whose needs have not shipped", (t) => {
  const dir = repo(t);
  const r = runScript("scripts/run-start.mjs", [B], { cwd: dir });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /needs 0000001/);
  const ready = repo(t, [row(1, A, "O1: a", "shipped"), row(2, B, "O1: b (needs 0000001)", "planned")]);
  assert.equal(runScript("scripts/run-start.mjs", [B], { cwd: ready }).status, 0);
});

test("req-002-free-rows: resume detection names the answered row, the open questions, and the free row", (t) => {
  const dir = repo(t);
  ask(dir);
  const out = () => runScript("scripts/resume-detect.mjs", [], { cwd: dir }).stdout;
  assert.match(out(), /^decisions waiting: 1$/m);
  assert.match(out(), /^roadmap: next feature: 0000003-gamma$/m);
  fillIn(dir, "B");
  assert.match(out(), /^roadmap: answered: 0000001-alpha$/m);
});

test("req-002-free-rows: a goal with a waiting row is not achieved", (t) => {
  const dir = repo(t, [row(1, A, "O1: a", "waiting")]);
  put(dir, "plan/roadmap.md", read(dir, "plan/roadmap.md") + "\n## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n| O1 | x | human |\n");
  const r = runScript("scripts/goal-check.mjs", ["achieve"], { cwd: dir });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /0000001-alpha waits for the human/);
  assert.match(read(dir, "plan/north-star.md"), /status: "active"/);
});

const stop = (dir, reply, extra = {}) => runHook("hooks/enforcement/loop-continue.mjs", { cwd: dir, last_assistant_message: reply, ...extra }, { cwd: dir }).stdout.trim();
const active = () => [row(1, A, "O1: a", "active"), row(2, B, "O1: b (needs 0000001)", "planned"), row(3, C, "O1: c", "planned")];
const BLOCKED = "10:00 P3 Validate: Blocked: 1 unmitigated critical or high security findings.";

test("req-003-stop-hook: AC-1 a blocked phase with another free row gets one block", (t) => {
  const dir = repo(t, active());
  const out = JSON.parse(stop(dir, BLOCKED));
  assert.equal(out.decision, "block");
  assert.match(out.reason, /0000003-gamma/);
  assert.match(out.reason, /decision-queue\.mjs/);
  assert.equal(stop(dir, BLOCKED, { stop_hook_active: true }), "");
});

test("req-003-stop-hook: AC-2 a loop stop and a credential stop pass", (t) => {
  const dir = repo(t, active());
  assert.equal(stop(dir, "10:00 Supervise: Blocked: the remote refuses each push."), "");
  assert.equal(stop(dir, "10:00 P4 Ship: Blocked: possible credential in a.txt. Remove it or confirm it is not a secret."), "");
  assert.equal(stop(dir, "10:00 Supervise: Question: D-001 waits."), "");
});

test("req-003-stop-hook: AC-3 a blocked row with no free one passes", (t) => {
  const dir = repo(t, active().slice(0, 2));
  assert.equal(stop(dir, BLOCKED), "");
});

test("req-004-resume-path: AC-1 the next branch holds the merge records, and the blocked one holds the work", (t) => {
  const dir = repo(t);
  const git = (...a) => {
    const r = spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...a], { cwd: dir, encoding: "utf8" });
    assert.equal(r.status, 0, a.join(" ") + r.stderr);
    return r.stdout.trim();
  };
  git("init", "-q", "-b", "main");
  git("add", ".");
  git("commit", "-qm", "main");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  git("checkout", "-qb", "feat/" + A);
  put(dir, "plan/record.md", "the merge record of the row before\n");
  git("add", ".");
  git("commit", "-qm", "record");
  const record = git("rev-parse", "HEAD");
  assert.equal(runScript("scripts/run-start.mjs", [A], { cwd: dir }).status, 0);
  put(dir, "src/work.txt", "half done\n");
  git("add", "-f", ".");
  git("commit", "-qm", "work");

  const base = queue(dir, "base");
  assert.equal(base.status, 0, base.stderr);
  assert.equal(base.stdout.trim(), record);
  git("checkout", "-qb", "feat/" + C, base.stdout.trim());
  assert.ok(existsSync(join(dir, "plan/record.md")));
  assert.equal(existsSync(join(dir, "src/work.txt")), false);
  assert.equal(statusOf(dir, A), "planned");
  assert.equal(ask(dir).status, 0);
  assert.equal(queue(dir, "next").stdout.trim(), "next " + C);
  git("add", ".");
  git("commit", "-qm", "queue");
  git("checkout", "-q", "feat/" + A);
  assert.equal(read(dir, "src/work.txt"), "half done\n");
});

test("req-004-resume-path: AC-2 resume needs each answer, then sets the row active", (t) => {
  const dir = repo(t);
  ask(dir);
  const early = queue(dir, "resume", A);
  assert.equal(early.status, 2);
  assert.match(early.stderr, /D-001/);
  assert.equal(statusOf(dir, A), "waiting");
  fillIn(dir, "B");
  assert.equal(queue(dir, "resume", A).status, 0);
  assert.equal(statusOf(dir, A), "active");
});

test("req-004-resume-path: resume refuses while another row is active", (t) => {
  const dir = repo(t);
  ask(dir);
  fillIn(dir, "B");
  put(dir, "plan/roadmap.md", read(dir, "plan/roadmap.md").replace("| O1: c | planned |", "| O1: c | active |"));
  assert.equal(queue(dir, "resume", A).status, 2);
});

// Defects that the independent review proved (ADR-0089).
test("req-004-resume-path: a waiting row with no question never counts as answered", (t) => {
  const dir = repo(t, [row(1, A, "O1: a", "waiting"), row(2, C, "O1: c", "planned")]);
  assert.equal(queue(dir, "next").stdout.trim(), "next " + C);
  const r = queue(dir, "resume", A);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no question/);
  assert.doesNotMatch(runScript("scripts/resume-detect.mjs", [], { cwd: dir }).stdout, /roadmap: answered/);
  put(dir, "plan/roadmap.md", read(dir, "plan/roadmap.md") + "\n## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n| O1 | x | human |\n");
  assert.match(runScript("scripts/goal-check.mjs", ["lint"], { cwd: dir }).stdout, /0000001-alpha waits with no question/);
});

test("req-002-free-rows: an active row comes before an answered one", (t) => {
  const dir = repo(t);
  ask(dir);
  fillIn(dir, "B");
  put(dir, "plan/roadmap.md", read(dir, "plan/roadmap.md").replace("| O1: c | planned |", "| O1: c | active |"));
  assert.equal(queue(dir, "next").stdout.trim(), "active " + C);
});

test("req-002-free-rows: each way to write the needs counts, and one with no id is a finding", (t) => {
  for (const needs of ["(needs 0000001-alpha and 0000009-x)", "(Needs 0000001)", "(needs row 0000001 & 0000009)"]) {
    const dir = repo(t, [row(1, A, "O1: a", "planned"), row(2, B, "O1: b " + needs, "planned")]);
    assert.match(runScript("scripts/run-start.mjs", [B], { cwd: dir }).stderr, /needs 0000001/, needs);
  }
  const dir = repo(t, [row(1, B, "O1: b (needs the login page)", "planned")]);
  put(dir, "plan/roadmap.md", read(dir, "plan/roadmap.md") + "\n## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n| O1 | x | human |\n");
  assert.match(runScript("scripts/goal-check.mjs", ["lint"], { cwd: dir }).stdout, /0000002-beta needs something that names no feature id/);
});

test("req-001-waiting-list: a follow-up question holds the row again", (t) => {
  const dir = repo(t);
  ask(dir);
  fillIn(dir, "not sure, what does B cost?");
  assert.equal(ask(dir).status, 0);
  assert.match(queue(dir, "list").stdout, /^D-002/m);
  assert.equal(queue(dir, "resume", A).status, 2);
});

test("req-004-resume-path: base refuses after main came into the branch", (t) => {
  const dir = repo(t);
  const git = (...a) => {
    const r = spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...a], { cwd: dir, encoding: "utf8" });
    assert.equal(r.status, 0, a.join(" ") + r.stderr);
    return r.stdout.trim();
  };
  git("init", "-q", "-b", "main");
  git("add", ".");
  git("commit", "-qm", "main");
  git("checkout", "-qb", "feat/a");
  put(dir, "plan/current/build-log.md", "log\n");
  git("add", "-f", ".");
  git("commit", "-qm", "start");
  git("checkout", "-q", "main");
  put(dir, "other.md", "shipped later\n");
  git("add", ".");
  git("commit", "-qm", "other row");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  git("checkout", "-q", "feat/a");
  assert.equal(queue(dir, "base").status, 0, "main moved, but the branch does not hold it");
  git("merge", "-q", "--no-edit", "main");
  const r = queue(dir, "base");
  assert.equal(r.status, 2);
  assert.match(r.stderr, /cherry-pick/);
});

test("req-004-resume-path: the stop rules name a scope for each stop and the steps to queue one", () => {
  const t = readFileSync(join(PACK, "skills/ravintio-orchestrator/references/orchestrator-exception-stops.md"), "utf8");
  assert.match(t, /\| Exception \| Scope \| Message \|/);
  for (const line of t.split("\n").filter((l) => /^\| .*Blocked: /.test(l))) assert.match(line, /\| (row|loop) \|/, line.slice(0, 80));
  const ref = readFileSync(join(PACK, "skills/ravintio-north-star/references/north-star-decisions.md"), "utf8");
  for (const word of ["decision-queue.mjs base", "decision-queue.mjs ask", "decision-queue.mjs next", "decision-queue.mjs resume", "never writes an answer"]) assert.ok(ref.includes(word), word);
  assert.match(readFileSync(join(PACK, "skills/ravintio-north-star/SKILL.md"), "utf8"), /references\/north-star-decisions\.md/);
});
