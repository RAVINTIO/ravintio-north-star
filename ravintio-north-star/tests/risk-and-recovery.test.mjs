// req-001-risk-rating, req-002-review-gate, req-003-healthy-main: a risky diff needs an
// independent review, and a broken main gets a revert (0000120, ADR-0090).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PACK, runScript, tempDir } from "./helpers.mjs";
import { fakeGh } from "./gh-fake.mjs";

const ENV = { GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.com", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.com", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_SYSTEM: "/dev/null" };

function put(dir, files) {
  for (const [path, text] of Object.entries(files)) {
    if (text === null) { rmSync(join(dir, path)); continue; }
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
}
function gitIn(dir) {
  return (...a) => {
    const r = spawnSync("git", a, { cwd: dir, encoding: "utf8", env: { ...process.env, ...ENV } });
    assert.equal(r.status, 0, "git " + a.join(" ") + ": " + r.stderr);
    return r.stdout.trim();
  };
}
// A repo whose origin/main holds the first files, and whose branch holds the second.
function repo(t, before, after) {
  const dir = tempDir(t);
  const git = gitIn(dir);
  git("init", "-q", "-b", "main");
  put(dir, { "README.md": "x\n", ...before });
  git("add", "-A", "-f");
  git("commit", "-qm", "base");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  git("checkout", "-qb", "feat/x");
  if (after) commit(dir, after);
  return dir;
}
function commit(dir, files, message = "change") {
  put(dir, files);
  const git = gitIn(dir);
  git("add", "-A", "-f");
  git("commit", "-qm", message);
}
const risk = (dir, ...args) => runScript("scripts/risk-rate.mjs", args, { cwd: dir, env: ENV });

const HIGH = [
  ["a destructive migration", {}, { "db/migrations/2.sql": "ALTER TABLE a DROP COLUMN b;\n" }, /schema/],
  ["sign-in code", {}, { "src/auth/login.ts": "x\n" }, /sign-in/],
  ["a payment path", {}, { "src/billing/charge.ts": "x\n" }, /money/],
  ["a workflow", {}, { ".github/workflows/ci.yml": "x\n" }, /delivery/],
  ["a guard", {}, { "ravintio-north-star/hooks/enforcement/a.mjs": "x\n" }, /guard/],
  ["a dependency", { "package.json": '{\n  "version": "1.0.0"\n}\n' }, { "package.json": '{\n  "version": "1.1.0",\n  "dependencies": { "x": "1" }\n}\n' }, /dependency/],
  ["a skipped test", { "tests/a.test.js": "test('a', f);\n" }, { "tests/a.test.js": "test.skip('a', f);\n" }, /weaker test/],
  ["a deleted test", { "tests/a.test.js": "test('a', f);\n" }, { "tests/a.test.js": null }, /weaker test/],
  ["a dropped assertion", { "tests/a.test.js": "assert(a);\nassert(b);\n" }, { "tests/a.test.js": "assert(a);\n" }, /weaker test/],
  ["a large diff", {}, { "src/a.js": "x\n".repeat(1100) }, /large/],
  ["a workflow with a test name", {}, { ".github/workflows/e2e-test.yml": "x\n" }, /delivery/],
  ["a migration with a test name", {}, { "db/migrations/9_drop_test.sql": "x\n" }, /schema/],
  ["a manifest in a test folder", {}, { "tests/e2e/package.json": "{}\n" }, /dependency/],
  ["a Rails migration", {}, { "db/migrate/1_x.rb": "x\n" }, /schema/],
  ["an Alembic migration", {}, { "alembic/versions/1_x.py": "x\n" }, /schema/],
  ["a long sign-in name", {}, { "src/authentication/index.ts": "x\n" }, /sign-in/],
  ["a camel-case sign-in name", {}, { "src/AuthService.ts": "x\n" }, /sign-in/],
  ["a lower camel-case sign-in name", {}, { "src/authMiddleware.ts": "x\n" }, /sign-in/],
  ["a camel-case money name", {}, { "src/PaymentService.java": "x\n" }, /money/],
  ["another CI host", {}, { ".circleci/config.yml": "x\n" }, /delivery/],
  ["a dependency table", { "Cargo.toml": '[package]\nversion = "1.0.0"\n[dependencies.serde]\nversion = "1.0.0"\n' }, { "Cargo.toml": '[package]\nversion = "1.0.0"\n[dependencies.serde]\nversion = "9.0.0"\n' }, /dependency/],
  ["a skip with a reason", { "tests/a.test.js": 'test("a", f);\n' }, { "tests/a.test.js": 'test("a", { skip: "flaky" }, f);\n' }, /weaker test/],
  ["a Go skip", { "a_test.go": "x\n" }, { "a_test.go": "x\nt.SkipNow()\n" }, /weaker test/],
  ["a moved guard", { ".claude/hooks/a.mjs": "x\n" }, { ".claude/hooks/a.mjs": null, "old/a.mjs": "x\n" }, /guard/],
];
test("req-001-risk-rating: AC-1 each risky kind of change rates high and names its reason", (t) => {
  for (const [name, before, after, reason] of HIGH) {
    const r = risk(repo(t, before, after), "rate");
    assert.equal(r.status, 0, name + r.stderr);
    assert.match(r.stdout, /^risk: high$/m, name);
    assert.match(r.stdout, reason, name);
  }
});

test("req-001-risk-rating: AC-2 docs, records, and added tests rate low, and plain code rates medium", (t) => {
  const low = repo(t, { "tests/a.test.js": "assert(a);\n" }, { "src/hooks/useCart.test.tsx": "assert(a);\n", "src/schemas/user.test.ts": "assert(a);\n", "docs/a.md": "auth\n", "plan/x.md": "x\n", "tests/a.test.js": "assert(a);\nassert(b);\n", "README.md": "y\n" });
  assert.match(risk(low, "rate").stdout, /^risk: low$/m);
  assert.match(risk(repo(t, {}, { "src/a.js": "x\n" }), "rate").stdout, /^risk: medium$/m);
  const bump = repo(t, { "package.json": '{\n  "version": "1.0.0"\n}\n' }, { "package.json": '{\n  "version": "1.1.0"\n}\n' });
  assert.match(risk(bump, "rate").stdout, /^risk: low$/m);
  const cargo = repo(t, { "Cargo.toml": '[package]\nversion = "1.0.0"\n' }, { "Cargo.toml": '[package]\nversion = "1.1.0"\n' });
  assert.match(risk(cargo, "rate").stdout, /^risk: low$/m);
});

test("req-001-risk-rating: AC-3 a repo adds its own paths", (t) => {
  const dir = repo(t, { "ravintio-overrides/risk-paths.txt": "# pricing\nsrc/pricing/**\n" }, { "src/pricing/a.js": "x\n" });
  const r = risk(dir, "rate");
  assert.match(r.stdout, /^risk: high$/m);
  assert.match(r.stdout, /src\/pricing\/a\.js/);
});

test("req-001-risk-rating: the git config of the user does not change the rating", (t) => {
  const dir = repo(t, {}, { "src/auth/a.js": "x\n" });
  for (const key of ["diff.noprefix", "diff.mnemonicPrefix"]) {
    gitIn(dir)("config", key, "true");
    assert.match(risk(dir, "rate").stdout, /^risk: high$/m, key);
  }
});

test("req-001-risk-rating: a removed line that looks like a file header is content", (t) => {
  const dir = repo(t, { "src/a.sql.txt": "-- a/docs/x.md\nkeep\n" }, { "src/a.sql.txt": "keep\n", "src/auth/x.js": "x\n" });
  assert.match(risk(dir, "rate").stdout, /src\/auth\/x\.js/);
});

const AUTH = { "src/auth/login.ts": "one\n" };
const hashOf = (dir) => risk(dir, "rate").stdout.match(/^diff: ([0-9a-f]{64})$/m)[1];
const review = (hash, verdict = "clear") => ({ "plan/current/independent-review.md": "# Independent review\n\n**Diff:** " + hash + "\n**Verdict:** " + verdict + "\n" });

test("req-002-review-gate: AC-2 and AC-3 the gate needs a clear review of the same code", (t) => {
  const dir = repo(t, { "product.yml": 'version: "1.0.0"\n' }, AUTH);
  assert.equal(risk(dir, "gate").status, 1);
  const hash = hashOf(dir);
  commit(dir, review(hash, "findings open"));
  assert.match(risk(dir, "gate").stdout, /verdict/i);
  assert.equal(risk(dir, "gate").status, 1);
  commit(dir, review(hash));
  assert.equal(risk(dir, "gate").status, 0);
  commit(dir, { "product.yml": 'version: "1.1.0"\n', "docs/a.md": "x\n" });
  assert.equal(risk(dir, "gate").status, 0, "a version bump and docs keep the review");
  commit(dir, { "src/auth/login.ts": "two\n" });
  const stale = risk(dir, "gate");
  assert.equal(stale.status, 1);
  assert.match(stale.stdout, /the code changed after the review/);
});

test("req-002-review-gate: uncommitted code fails the gate, and a medium diff needs no review", (t) => {
  const dir = repo(t, {}, { "src/a.js": "x\n" });
  assert.equal(risk(dir, "gate").status, 0);
  put(dir, { "src/auth/late.js": "x\n" });
  const r = risk(dir, "gate");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /[Cc]ommit/);
});

test("req-002-review-gate: a binary change makes the review stale", (t) => {
  const dir = repo(t, {}, { ...AUTH, "src/a.bin": "a\0b" });
  const first = hashOf(dir);
  commit(dir, { "src/a.bin": "a\0c" });
  assert.notEqual(hashOf(dir), first);
});

test("req-002-review-gate: moved code makes the review stale", (t) => {
  const dir = repo(t, { "src/auth/a.js": "one\ntwo\nthree\n" }, { "src/auth/a.js": "check()\none\ntwo\nthree\n" });
  const first = hashOf(dir);
  commit(dir, { "src/auth/a.js": "one\ntwo\ncheck()\nthree\n" });
  assert.notEqual(hashOf(dir), first);
});

test("req-002-review-gate: a folder that is no git repo exits 2", (t) => {
  assert.equal(risk(tempDir(t), "gate").status, 2);
});

test("req-002-review-gate: AC-1 the archive script runs the gate and refuses without a review", () => {
  const script = readFileSync(join(PACK, "scripts/run-archive.mjs"), "utf8");
  assert.match(script, /risk-rate\.mjs/);
  const template = readFileSync(join(PACK, "templates/independent-review.template.md"), "utf8");
  assert.match(template, /^\*\*Diff:\*\* /m);
  assert.match(template, /^\*\*Verdict:\*\* /m);
  for (const f of ["skills/ravintio-validate-and-accept/SKILL.md", "skills/ravintio-orchestrator/references/orchestrator-light-discovery.md"]) assert.match(readFileSync(join(PACK, f), "utf8"), /risk-rate\.mjs/, f);
});

const SHA = "a".repeat(40);
const PARENT = "b".repeat(40);
const BASE = "repos/acme/widget/";
const checks = (o) => ({ json: { check_runs: Object.entries(o).map(([name, conclusion]) => ({ name, status: conclusion ? "completed" : "in_progress", conclusion })) } });
const LAST = "c".repeat(40);
const DONE = [{ json: { workflow_runs: [{ status: "completed" }] } }];
function health(onMerge, onParent, extra = [], flows = DONE, onLast = {}) {
  const { env } = fakeGh({ [BASE + "actions/runs?head_sha=" + SHA + "&per_page=100"]: flows, [BASE + "commits/" + LAST + "/check-runs?per_page=100"]: [checks(onLast)], [BASE + "commits/" + SHA]: [{ json: { parents: [{ sha: PARENT }] } }], [BASE + "commits/" + SHA + "/check-runs?per_page=100"]: onMerge, [BASE + "commits/" + PARENT + "/check-runs?per_page=100"]: [checks(onParent)] });
  return spawnSync(process.execPath, [join(PACK, "scripts/main-health.mjs"), SHA, "--repo", "acme/widget", "--interval-s", "0", ...extra], { env, encoding: "utf8" });
}

test("req-003-healthy-main: AC-1 a check that only the merge fails is a break", () => {
  const r = health([checks({ tests: null }), checks({ tests: "failure", lint: "success" })], { tests: "success", lint: "success" });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /^broken: tests$/m);
  assert.match(r.stdout, /north-star-recovery\.md/);
});

test("req-003-healthy-main: AC-2 a check that the parent failed too is inherited", () => {
  const r = health([checks({ tests: "failure", lint: "skipped" })], { tests: "failure" });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /^inherited: tests$/m);
  assert.equal(health([checks({ tests: "success" })], {}).status, 0);
  assert.equal(health([checks({ tests: "failure" })], {}).status, 1, "an unknown parent result counts as a break");
});

test("req-003-healthy-main: --base compares a revert with the last healthy commit", () => {
  const r = health([checks({ tests: "failure" })], { tests: "failure" }, ["--base", LAST], DONE, { tests: "success" });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /^broken: tests$/m);
});

test("req-003-healthy-main: a job that registers late still counts", () => {
  const flows = [{ json: { workflow_runs: [{ status: "in_progress" }] } }, DONE[0]];
  const r = health([checks({ lint: "success" }), checks({ lint: "success", tests: "failure" })], { tests: "success" }, [], flows);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /^broken: tests$/m);
});

test("req-003-healthy-main: no check run in time exits 3, and a bad call exits 2", () => {
  assert.equal(health([checks({})], {}, ["--timeout-min", "0"]).status, 3);
  assert.equal(spawnSync(process.execPath, [join(PACK, "scripts/main-health.mjs"), "main", "--repo", "acme/widget"], { encoding: "utf8" }).status, 2);
});

const ID = "0000007-demo";
function merged(t, change = {}) {
  const dir = repo(t, { "src/a.js": "good\n", "product.yml": 'version: "1.0.0"\n', "docs/overview.md": "old\n" });
  const git = gitIn(dir);
  git("checkout", "-q", "main");
  commit(dir, { "src/a.js": "bad\n", "src/new.js": "new\n", "product.yml": 'version: "1.1.0"\n', "docs/overview.md": "new\n", "docs/adr/0001-x.md": "why\n", "plan/_archive/0000007-demo/log.md": "log\n", ...change }, "0000007: Demo (#7)");
  const bad = git("rev-parse", "HEAD");
  commit(dir, { "src/other.js": "later\n" }, "later work");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  git("checkout", "-q", "feat/x");
  return { dir, git, bad };
}
const revert = (dir, ...args) => runScript("scripts/revert-merge.mjs", [...args, "--no-fetch"], { cwd: dir, env: ENV });
const has = (dir, f) => existsSync(join(dir, f));
const text = (dir, f) => readFileSync(join(dir, f), "utf8");

test("req-003-healthy-main: AC-3 the revert takes the code back and keeps the records", (t) => {
  const { dir, git, bad } = merged(t);
  const r = revert(dir, ID, bad);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(git("branch", "--show-current"), "hotfix/0000007-revert");
  assert.equal(text(dir, "src/a.js"), "good\n");
  assert.equal(has(dir, "src/new.js"), false);
  assert.equal(text(dir, "src/other.js"), "later\n");
  assert.equal(text(dir, "docs/overview.md"), "old\n");
  for (const f of ["docs/adr/0001-x.md", "plan/_archive/0000007-demo/log.md"]) assert.ok(has(dir, f), f);
  assert.equal(text(dir, "product.yml"), 'version: "1.1.0"\n');
  assert.equal(git("rev-list", "--count", "origin/main..HEAD"), "1", "the branch rule allows one commit");
  assert.equal(git("status", "--porcelain"), "");
});

test("req-003-healthy-main: the revert refuses a migration, a dirty tree, and a commit outside main", (t) => {
  const migration = merged(t, { "db/migrations/1.sql": "CREATE TABLE a;\n" });
  const r = revert(migration.dir, ID, migration.bad);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /migration/);
  assert.equal(migration.git("branch", "--show-current"), "feat/x");
  const rails = merged(t, { "db/migrate/1_x.rb": "x\n" });
  assert.equal(revert(rails.dir, ID, rails.bad).status, 2);
  const dirty = merged(t);
  put(dirty.dir, { "README.md": "edit\n" });
  assert.equal(revert(dirty.dir, ID, dirty.bad).status, 2);
  const outside = merged(t);
  assert.equal(revert(outside.dir, ID, SHA).status, 2);
});

test("req-003-healthy-main: a revert that conflicts leaves the branch as it was", (t) => {
  const { dir, git, bad } = merged(t);
  git("checkout", "-q", "main");
  commit(dir, { "src/a.js": "bad and more\n" }, "on top");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  git("checkout", "-q", "feat/x");
  const r = revert(dir, ID, bad);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /src\/a\.js/);
  assert.equal(git("branch", "--show-current"), "feat/x");
  assert.equal(git("status", "--porcelain"), "");
  assert.equal(git("branch", "--list", "hotfix/*"), "");
});

test("req-003-healthy-main: the loop checks main after each merge and knows the way back", () => {
  const skill = readFileSync(join(PACK, "skills/ravintio-north-star/SKILL.md"), "utf8");
  const step5 = skill.slice(skill.indexOf("### Step 5"), skill.indexOf("### Step 6"));
  assert.match(step5, /main-health\.mjs/);
  assert.ok(step5.indexOf("risk-rate.mjs gate") > 0 && step5.indexOf("risk-rate.mjs gate") < step5.indexOf("gh pr merge"), "the gate runs before the merge");
  const ref = readFileSync(join(PACK, "skills/ravintio-north-star/references/north-star-recovery.md"), "utf8");
  assert.match(ref.slice(ref.indexOf("Fix it forward")), /--base/, "a fix forward compares with the last healthy commit");
  for (const word of ["revert-merge.mjs", "rerun-failed-jobs", "main-health.mjs", "--base"]) assert.ok(ref.includes(word), word);
});
