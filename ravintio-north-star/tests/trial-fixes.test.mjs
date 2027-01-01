// req-001-phase-commits to req-005-product-ci: the defects that eleven unattended trials showed
// (0000123, ADR-0093).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PACK, runHook, runScript, tempDir } from "./helpers.mjs";

const put = (dir, files) => { for (const [p, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, p)), { recursive: true }); writeFileSync(join(dir, p), text); } };
const git = (dir, ...args) => spawnSync("git", args, { cwd: dir, encoding: "utf8" });
function repo(t, files = {}) {
  const dir = tempDir(t);
  for (const a of [["init", "-q"], ["config", "user.name", "T"], ["config", "user.email", "t@example.com"], ["config", "commit.gpgsign", "false"], ["config", "core.hooksPath", join(PACK, "hooks")]]) git(dir, ...a);
  symlinkSync(PACK, join(dir, "ravintio-north-star"));
  put(dir, files);
  return dir;
}
const commit = (dir, ...paths) => { git(dir, "add", ...paths); return git(dir, "commit", "-m", "Add a file"); };
const block = (n) => "### P" + n + ": Phase\n\n| Field | Value |\n|--|--|\n| Start | `2027-01-01T00:00:00Z` |\n\n";
const LOG = "plan/current/build-log.md";

test("req-001-phase-commits: AC-1 and AC-2 a report waits for its phase", (t) => {
  for (const [n, file] of [[1, "scope.md"], [1, "requirements/req-001-a.md"], [3, "security-report.md"], [4, "build-report.md"]]) {
    const before = [0, 1, 2, 3].filter((k) => k < n).map(block).join("");
    const dir = repo(t, { [LOG]: before, ["plan/current/" + file]: "# A file\n" });
    const r = commit(dir, "plan/current/" + file);
    assert.notEqual(r.status, 0, file);
    assert.match(r.stderr + r.stdout, new RegExp("P" + n + " is not open"), file);
    assert.match(r.stderr + r.stdout, new RegExp("build-log-phase\\.mjs next " + (n - 1)), file);
    put(dir, { [LOG]: before + block(n) });
    const ok = commit(dir, "plan/current/" + file);
    assert.equal(ok.status, 0, file + ok.stderr + ok.stdout);
  }
});

test("req-001-phase-commits: AC-3 no run, a skipped phase, and a deletion pass", (t) => {
  const bare = repo(t, { "plan/current/scope.md": "# Scope\n" });
  assert.equal(commit(bare, "plan/current/scope.md").status, 0, "no build log");
  const dir = repo(t, { [LOG]: block(0) + "- Skipped: P1 (a reason, 2027-01-01T00:00:00Z)\n", "plan/current/scope.md": "# Scope\n" });
  assert.equal(commit(dir, "plan/current/scope.md").status, 0, "a skipped phase");
  put(dir, { [LOG]: block(0) });
  git(dir, "rm", "-q", "plan/current/scope.md");
  assert.equal(git(dir, "commit", "-m", "Remove a file").status, 0, "a deletion");
});

test("req-002-review-rounds: the rule goes on while a round closes a finding", () => {
  const rule = readFileSync(join(PACK, "skills/ravintio-validate-and-accept/references/validate-independent-review.md"), "utf8");
  const stops = readFileSync(join(PACK, "skills/ravintio-orchestrator/references/orchestrator-exception-stops.md"), "utf8");
  for (const text of [rule, stops]) {
    assert.doesNotMatch(text, /after 3 rounds/);
    assert.match(text, /still open after 3 fixes/);
  }
  assert.match(rule, /The lead never sets or improves a verdict/);
  assert.match(rule, /no limit on the rounds/);
});

const ROW = (status, id = "0000001-demo") => "| 1 | " + id + " | Demo | O1: a demo | " + status + " | - |\n";
const goalRepo = (t, rows, files = {}) => {
  const dir = tempDir(t);
  put(dir, {
    "plan/north-star.md": "---\nstatus: \"active\"\n---\n# North Star\n",
    "plan/roadmap.md": "# Roadmap\n\n## Features\n\n| Order | Feature id | Title | Outcome | Status | PR |\n|--|--|--|--|--|--|\n" + rows + "\n## Outcomes\n\n| Id | Outcome | Check |\n|--|--|--|\n| O1 | It works | `node --version` |\n\n## Change log\n\n- 2027-01-01T00:00:00Z: started.\n",
    ...files,
  });
  return dir;
};
const ARCHIVED = { "plan/_archive/0000001-demo-2027-01-01/build-log.md": "x\n" };

test("req-003-closed-rows: AC-1 achieve closes the archived row", (t) => {
  const dir = goalRepo(t, ROW("active"), ARCHIVED);
  const r = runScript("scripts/goal-check.mjs", ["achieve"], { cwd: dir });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const map = readFileSync(join(dir, "plan/roadmap.md"), "utf8");
  assert.ok(map.includes(ROW("shipped")));
  assert.match(map, /: 0000001-demo set to shipped \(no outcome check failed, and the merge adds the PR link\)\.\n$/);
  assert.match(readFileSync(join(dir, "plan/north-star.md"), "utf8"), /^status: "achieved"$/m);
  const prose = runScript("scripts/prose-check.mjs", ["check", "--files", "plan/roadmap.md"], { cwd: dir });
  assert.equal(prose.status, 0, "the new line follows the prose rules: " + prose.stdout);
});

test("req-003-closed-rows: a human outcome closes the row, and the line claims no pass", (t) => {
  const dir = goalRepo(t, ROW("active"), ARCHIVED);
  const path = join(dir, "plan/roadmap.md");
  writeFileSync(path, readFileSync(path, "utf8").replace(/\| O1 \| It works \| [^|]* \|/, "| O1 | It works | human |"));
  assert.equal(runScript("scripts/goal-check.mjs", ["achieve"], { cwd: dir }).status, 3);
  assert.match(readFileSync(path, "utf8"), /set to shipped \(no outcome check failed, /);
});

test("req-003-closed-rows: AC-2 a row with no archive, or a planned row, keeps the goal open", (t) => {
  for (const [rows, files] of [[ROW("active"), {}], [ROW("active") + ROW("planned", "0000002-more"), ARCHIVED]]) {
    const dir = goalRepo(t, rows, files);
    const before = readFileSync(join(dir, "plan/roadmap.md"), "utf8");
    const r = runScript("scripts/goal-check.mjs", ["achieve"], { cwd: dir });
    assert.equal(r.status, 1, r.stdout);
    assert.match(r.stdout, /is (active|planned), so the goal is open/);
    assert.equal(readFileSync(join(dir, "plan/roadmap.md"), "utf8"), before);
    assert.match(readFileSync(join(dir, "plan/north-star.md"), "utf8"), /^status: "active"$/m);
  }
});

test("req-004-human-goal: AC-1 the goal text passes the commit and the write hook", (t) => {
  const text = "# North Star\n\n## Goal\n\nA line that does not fit is skipped by the tool.\n";
  const dir = repo(t, { "plan/north-star.md": text, "plan/other.md": text });
  assert.equal(commit(dir, "plan/north-star.md").status, 0);
  assert.notEqual(commit(dir, "plan/other.md").status, 0, "another plan file still follows the rules");
  assert.equal(runScript("scripts/prose-check.mjs", ["check", "--files", "plan/north-star.md"], { cwd: dir }).status, 0, "also by name");
  assert.equal(runScript("scripts/prose-check.mjs", ["check", "--files", "plan/other.md"], { cwd: dir }).status, 1);
  const r = runHook("hooks/enforcement/prose-on-write.mjs", { tool_name: "Write", tool_input: { file_path: join(dir, "plan/north-star.md") }, cwd: dir }, { cwd: dir, env: { CLAUDE_PROJECT_DIR: dir } });
  assert.doesNotMatch(r.stdout + r.stderr, /passive/);
});

const ci = (dir) => runScript("scripts/product-ci.mjs", [], { cwd: dir });
const PACK_FLOW = readFileSync(join(PACK, "hooks/ravintio.yml"), "utf8");
const OWN = { ".github/workflows/ravintio.yml": PACK_FLOW };

test("req-005-product-ci: AC-1 and AC-2 product files need a CI job of their own", (t) => {
  const dir = repo(t, { ...OWN, "src/tally/cli.mjs": "x\n", "src/README.md": "x\n" });
  git(dir, "add", ".github", "src");
  const r = ci(dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /\.github\/workflows\//);
  put(dir, { ".github/workflows/tests.yml": "# run: nothing\njobs: {}\n" });
  assert.equal(ci(dir).status, 1, "a workflow with no step");
  put(dir, { ".github/workflows/tests.yml": "on: pull_request\njobs:\n  t:\n    steps:\n      - run: ./test.sh\n" });
  assert.equal(ci(dir).status, 0);
  const inside = repo(t, { ".github/workflows/ravintio.yml": PACK_FLOW + "\n  product:\n    steps:\n      - run: ./test.sh\n", "src/tally/cli.mjs": "x\n" });
  git(inside, "add", "src");
  assert.equal(ci(inside).status, 0, "a job that the repo added to the pack workflow");
  const block = repo(t, { ".github/workflows/ravintio.yml": PACK_FLOW + "\n  product:\n    steps:\n      - name: Test\n        run: |\n          # The product\n          npm test\n", "src/tally/cli.mjs": "x\n" });
  git(block, "add", "src");
  assert.equal(ci(block).status, 0, "a step with a block, in the pack workflow");
  const night = repo(t, { ...OWN, ".github/workflows/nightly.yml": readFileSync(join(PACK, "templates/nightly-workflow.template.yml"), "utf8"), "src/tally/cli.mjs": "x\n" });
  git(night, "add", "src");
  assert.equal(ci(night).status, 1, "a nightly job checks no PR");
  for (const [on, want] of [["on: pull_request", 0], ["on: [push, pull_request]", 0], ["on: push", 0], ["\"on\":\n  pull_request:\n    branches: [main]", 0], ["on:\n  push:\n    branches: [main]", 1], ["on:\n  push:\n    tags: ['v*']", 1], ["on: workflow_dispatch", 1], ["name: push\non:\n  schedule:\n    - cron: '1 1 * * *'", 1]]) {
    const one = repo(t, { ...OWN, ".github/workflows/t.yml": on + "\njobs:\n  t:\n    steps:\n      - run: ./test.sh\n", "src/tally/cli.mjs": "x\n" });
    git(one, "add", "src");
    assert.equal(ci(one).status, want, on);
  }
  const other = repo(t, { ...OWN, "src/tally/cli.mjs": "x\n", ".gitlab-ci.yml": "test:\n  script: ./test.sh\n" });
  git(other, "add", "src");
  assert.equal(ci(other).status, 0, "another CI host");
});

test("req-005-product-ci: a repo with no product file passes, and the archive runs the check", (t) => {
  const dir = repo(t, { ...OWN, "src/README.md": "x\n", "src/tally/component.yml": "id: tally\n", "src/tally/docs/purpose.md": "x\n", "src/ravintio-north-star/a.mjs": "x\n" });
  git(dir, "add", "src");
  assert.equal(ci(dir).status, 0, ci(dir).stdout);
  const archive = readFileSync(join(PACK, "scripts/run-archive.mjs"), "utf8");
  assert.match(archive, /product-ci\.mjs/);
});

test("req-005-product-ci: a diff that changes one of the new checks rates high", () => {
  const script = readFileSync(join(PACK, "scripts/risk-rate.mjs"), "utf8");
  const guard = new RegExp(/\['guard', \/(.*)\/\]/.exec(script)[1]);
  for (const f of ["phase-commit-check", "product-ci", "build-log-check", "run-archive"]) assert.ok(guard.test("ravintio-north-star/scripts/" + f + ".mjs"), f);
});

test("req-005-product-ci: AC-3 a rework line with several words counts", (t) => {
  const dir = tempDir(t);
  put(dir, { "build-log.md": "- Rework: REQ-001 (U6 review fixes): a reason (2027-01-01T00:00:00Z)\n- Rework: REQ-001: again (2027-01-01T00:00:00Z)\n" });
  const r = runScript("scripts/workflow-metrics.mjs", [dir], { cwd: dir });
  assert.match(r.stdout, /Rework loops per requirement \(highest\) \| 2/, r.stdout + r.stderr);
});
