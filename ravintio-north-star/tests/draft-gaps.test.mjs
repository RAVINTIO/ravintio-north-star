// req-003-fresh-drafts: a draft holds current facts or a marked gap, and a leftover gap
// stops the run (0000111, ADR-0082).
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { runScript, tempDir } from "./helpers.mjs";

const OLD = "0000004-demo-run-2";
const NEW = "0000009-demo-run-3";
const ARCHIVE = `plan/_archive/${OLD}-2026-12-01`;

function put(dir, path, text) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), text);
}

// A repo with one like run, a roadmap row for the new run, and an empty plan/current/.
function repo(t, files, { row = true } = {}) {
  const dir = tempDir(t);
  put(dir, "product.yml", 'id: "x"\nversion: "0.7.0"\n');
  mkdirSync(join(dir, "plan/current"), { recursive: true });
  if (row) put(dir, "plan/roadmap.md", `| Order | Feature id | Title | Outcome | Status | PR |\n|---|---|---|---|---|---|\n| 12 | ${NEW} | Demo run 3 | The small run, after rows 8 to 11 | active | - |\n`);
  for (const [name, text] of Object.entries(files)) put(dir, join(ARCHIVE, name), text);
  return dir;
}

const draft = (dir, phase) => {
  const r = runScript("scripts/p0-draft.mjs", [NEW, "--from", ARCHIVE, "--phase", phase], { cwd: dir });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
};
const read = (dir, f) => readFileSync(join(dir, "plan/current", f), "utf8");

test("req-003-fresh-drafts: AC-1 the problem and the goal come from the roadmap row", (t) => {
  const files = {
    "design.md": "# Design\n\n- Problem: Row 4 repeats 0000002. It also compares.\n- Track: light\n",
    "feature-brief.md": "# Brief\n\n## Business Goal\n\nThe old goal after row 3.\n\nA second paragraph.\n\n## Features\n\nKept.\n",
  };
  const dir = repo(t, files);
  const out = draft(dir, "0");
  assert.match(read(dir, "design.md"), /^- Problem: The small run, after rows 8 to 11\.\n- Track: light$/m);
  assert.match(read(dir, "feature-brief.md"), /## Business Goal\n\nThe small run, after rows 8 to 11\.\n\n## Features\n\nKept\./);
  assert.doesNotMatch(out, /\{\{gap/);
  const bare = repo(t, files, { row: false });
  draft(bare, "0");
  assert.match(read(bare, "design.md"), /^- Problem: \{\{gap: [^}]+\}\}$/m);
  assert.match(read(bare, "feature-brief.md"), /## Business Goal\n\n\{\{gap: [^}]+\}\}\n\n## Features/);
});

const PLAN = [
  "# Execution Plan", "", "## Branch-point reads", "",
  "| File | Commit read | Unit |", "|------|-------------|------|",
  "| `scripts/a.mjs` | 07c0cdc | U1 |", "| `docs/none.md` | 07c0cdd | U1 |", "",
  "## Next", "", "| File | Commit read |", "|---|---|", "| `scripts/a.mjs` | as before |", "",
].join("\n");

test("req-003-fresh-drafts: AC-1 each branch-point commit comes from origin/main or is a gap", (t) => {
  const dir = repo(t, { "execution-plan.md": PLAN });
  put(dir, "ravintio-north-star/scripts/a.mjs", "1\n");
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "commit.gpgsign=false", ...args], { cwd: dir, encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout.trim();
  };
  git("init", "-q");
  git("add", "ravintio-north-star/scripts/a.mjs");
  git("commit", "-q", "--no-verify", "-m", "a");
  git("update-ref", "refs/remotes/origin/main", "HEAD");
  const hash = git("log", "-1", "--format=%h");
  const out = draft(dir, "1");
  const text = read(dir, "execution-plan.md");
  assert.ok(text.includes("| `scripts/a.mjs` | " + hash + " | U1 |"), text);
  assert.match(text, /\| `docs\/none\.md` \| \{\{gap: [^}]+\}\} \| U1 \|/);
  assert.match(text, /\| as before \|/, "a table in another section stays");
  assert.match(out, /^Review: plan\/current\/execution-plan\.md:8: \{\{gap: /m);
  const noGit = repo(t, { "execution-plan.md": PLAN });
  draft(noGit, "1");
  assert.doesNotMatch(read(noGit, "execution-plan.md"), /07c0cd/);
});

test("req-003-fresh-drafts: AC-1 a stale sentence or cell becomes a gap with a Review line", (t) => {
  const dir = repo(t, {
    "discovery.md": [
      "# Discovery", "",
      "- Upstream: the meter (0000003). The suite runs in CI.",
      "- ADR-0063 adds the repeat in 0000001. ADR-0064 adds the draft.",
      "- Only row 5 landed after the last run. It changed the meter. The doc stays.",
      "- Rows 2 and 3 shipped. This run follows row 12.",
      "- This session began with fresh context.",
      "- The harness did not change. Both runs use one model.",
      "| R-001 | The model differs from 0000002 | low | One session |", "",
    ].join("\n"),
  });
  const out = draft(dir, "0");
  assert.deepEqual(read(dir, "discovery.md").split("\n").slice(2, 9), [
    "- Upstream: {{gap: this fact named 0000003}} The suite runs in CI.",
    "- {{gap: this fact named 0000001}} ADR-0064 adds the draft.",
    "- {{gap: what landed since the last re-measure}} The doc stays.",
    "- {{gap: this fact named rows 2 and 3}} This run follows row 12.",
    "- {{gap: how this session began}}",
    "- {{gap: whether the harness changed}}",
    "| R-001 | {{gap: this fact named 0000002}} | low | One session |",
  ]);
  for (const n of [3, 4, 5, 6, 7, 8, 9]) assert.match(out, new RegExp(`^Review: plan/current/discovery\\.md:${n}: \\{\\{gap: [^}]+\\}\\}$`, "m"));
});

test("req-003-fresh-drafts: AC-1 the run's own bare id becomes a gap, and a swapped comparison id stays", (t) => {
  const dir = repo(t, { "discovery.md": "# D\n\n- It repeats 0000002.\n- Run 0000004 took one session.\n- The pair 0000002 and 0000004 shows the spread.\n" });
  const section = (id) => `## Re-measure: ${id}\n\n| P0 | 0 | 0 | 0 | 0 | 3 |\n| Total | 0 | 9 | 0 | 9 | 3 |\n`;
  put(dir, "plan/token-baseline.md", ["0000002-r-b", OLD].map(section).join("\n"));
  const out = draft(dir, "0");
  assert.match(read(dir, "discovery.md"), /^- It repeats 0000004\.\n- \{\{gap: this fact named 0000004\}\}\n- \{\{gap: this fact named 0000002 and 0000004\}\}$/m);
  assert.match(out, /^Review: plan\/current\/discovery\.md:3: - It repeats 0000004\.$/m, "a lone swap keeps its Review line");
});

test("req-003-fresh-drafts: AC-2 a P3 draft copies no result", (t) => {
  const dir = repo(t, {
    "verification-report.md": [
      "# V", "", "| Criterion | Method | Outcome | Observation |", "|---|---|---|---|",
      "| AC-1 | Read | verified | `docs/a.md:35` holds it. `prose-check` exit 0 |",
      "| AC-2 | Suite | `verified` | 287 passed, 0 failed, 2 skipped |",
      "| AC-3 | Meter | not-verifiable | After the merge |", "",
    ].join("\n"),
    "acceptance-evidence.md": "# E\n\n| Suite | 287 passed, 0 failed, 2 skipped (two copy tests) |\n\nSelf-correction cycles: 0.\n\n## Docs edit pass\n\n- Cycles: 1, with no edit.\n- Final exit code: 0.\n",
  });
  const out = draft(dir, "3");
  const report = read(dir, "verification-report.md");
  const evidence = read(dir, "acceptance-evidence.md");
  assert.doesNotMatch(report + evidence, /\| `?verified|\d+ passed|copy tests|a\.md:\d|exit (code: )?0|[Cc]ycles: \d/);
  assert.match(report, /`docs\/a\.md:\{\{gap: [^}]+\}\}` holds it\./);
  assert.match(report, /\| AC-3 \| Meter \| not-verifiable \| After the merge \|/);
  assert.match(evidence, /^Self-correction cycles: \{\{gap: [^}]+\}\}\.$/m);
  assert.match(evidence, /^- Cycles: \{\{gap: [^}]+\}\}\.$/m);
  const gaps = (report + evidence).match(/\{\{gap: /g).length;
  assert.equal(out.match(/^Review: \S+:\d+: \{\{gap: [^}]+\}\}$/gm).length, gaps, "one Review line per gap");
});

const GAP = "- {{gap: what landed}}\n";

test("req-003-fresh-drafts: AC-3 confirm refuses a gap in each P0 file and writes nothing", (t) => {
  for (const file of ["design.md", "discovery.md", "feature-brief.md"]) {
    const dir = tempDir(t);
    put(dir, "plan/current/design.md", "# Design\n");
    put(dir, "plan/current/build-log.md", "# Log\n\n### P0: Discovery\n");
    put(dir, `plan/current/${file}`, GAP);
    const before = read(dir, "design.md") + read(dir, "build-log.md");
    const r = runScript("scripts/build-log-phase.mjs", ["confirm"], { cwd: dir });
    assert.equal(r.status, 2, file);
    assert.match(r.stderr, new RegExp(`^build-log-phase: .*${file}`));
    assert.equal(read(dir, "design.md") + read(dir, "build-log.md"), before);
  }
});

test("req-003-fresh-drafts: AC-3 the consistency check names each file with a gap", (t) => {
  const dir = tempDir(t);
  put(dir, "plan/current/scope.md", GAP);
  put(dir, "plan/current/requirements/req-001-a.md", GAP);
  put(dir, "plan/current/requirements/req-002-b.md", "A script writes a `{{gap}}` marker.\n");
  const r = runScript("scripts/consistency-check.mjs", [join(dir, "plan/current")]);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /scope\.md: .*\{\{gap/);
  assert.match(r.stdout, /requirements\/req-001-a\.md: .*\{\{gap/);
  assert.doesNotMatch(r.stdout, /req-002-b\.md: .*\{\{gap/, "prose that names the marker is no gap");
});

test("req-003-fresh-drafts: AC-3 the archive refuses a gap and changes no file", (t) => {
  const dir = tempDir(t);
  put(dir, "plan/current/build-log.md", `| Feature ID | \`${NEW}\` |\n`);
  put(dir, "plan/current/build-report.md", "## Notes\n");
  put(dir, "plan/current/requirements/req-001-a.md", GAP);
  const r = runScript("scripts/run-archive.mjs", [NEW], { cwd: dir });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /^run-archive: .*requirements\/req-001-a\.md.*\{\{gap/);
  assert.equal(existsSync(join(dir, "plan/_archive")), false);
  assert.deepEqual(readdirSync(join(dir, "plan/current")).sort(), ["build-log.md", "build-report.md", "requirements"]);
});

// req-004-draft-and-size-fixes (0000118, ADR-0088).
test("req-004-draft-and-size-fixes: AC-1 a criterion number stays, and a speed comparison is a gap", (t) => {
  const section = (id, p0) => "## Re-measure: " + id + "\n\n| Phase | a | b | c | Total | Responses |\n|--|--|--|--|--|--|\n| P0 | 1 | 1 | 1 | 100 | " + p0 + " |\n| Total | 1 | 1 | 1 | 1000 | 10 |\n\n";
  const files = {
    "design.md": "# Design\n\n- AC-3: Its notes compare the P0 response count with the 3 in 0000002.\n- The run speed differs. This run is `fast`, and 0000002 was `standard`.\n",
  };
  const dir = repo(t, files);
  put(dir, "plan/token-baseline.md", section("0000002-demo-run", 3) + section(OLD, 5));
  draft(dir, "0");
  const design = read(dir, "design.md");
  assert.match(design, /AC-3: Its notes compare the P0 response count with the 5 in 0000004\./);
  assert.doesNotMatch(design, /`standard`/);
  assert.match(design, /\{\{gap: how the run speeds compare\}\}/);
});

test("req-004-draft-and-size-fixes: AC-2 the ship draft gaps a sentence on the order of a pair", (t) => {
  const dir = repo(t, {});
  put(dir, "plan/changelog/" + OLD + "-2026-12-01.md", "# Changelog (" + OLD + ", 01 Dec 2026)\n\n**Feature:** Demo\n**Version:** 0.6.0\n**PR:** pending\n\n## Why\n\nThe goal asks for two runs. This run is the first of the pair.\n");
  put(dir, ARCHIVE + "/note.md", "x\n");
  const r = runScript("scripts/ship-draft.mjs", [NEW, "--from", ARCHIVE], { cwd: dir });
  assert.equal(r.status, 0, r.stderr);
  const name = readdirSync(join(dir, "plan/changelog")).find((f) => f.startsWith(NEW));
  const text = readFileSync(join(dir, "plan/changelog", name), "utf8");
  assert.match(text, /The goal asks for two runs\. \{\{gap: the place of this run in its pair\}\}/);
  assert.match(r.stdout, /Review: .*the place of this run/);
});
