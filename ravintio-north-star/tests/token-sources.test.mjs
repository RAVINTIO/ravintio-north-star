// req-005-token-sources: the token meter ranks what fills the context (feature 0000112, ADR-0083).
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { runScript, tempDir } from "./helpers.mjs";

const LOG = `# Build Log

| Field | Value |
|-------|-------|
| Pipeline start | \`2026-12-06T10:00:00Z\` |

### P0: Discovery

| Field | Value |
|-------|-------|
| Start | \`2026-12-06T10:00:00Z\` |
| End | \`2026-12-06T11:00:00Z\` |
`;

const at = (minute, hour = 10) => `2026-12-06T${hour}:${String(minute).padStart(2, "0")}:00.000Z`;
const text = (value) => ({ type: "text", text: value });
const call = (id, name, input = {}) => ({ type: "tool_use", id, name, input });

// One assistant record. Several records may share one message id.
const reply = (id, timestamp, content = [], model = "a-model") => ({
  type: "assistant",
  timestamp,
  message: { id, model, usage: { input_tokens: 1, cache_read_input_tokens: 100 }, content },
});
const user = (content, extra = {}) => ({ type: "user", timestamp: at(0), message: { role: "user", content }, ...extra });
const result = (id, content) => user([{ type: "tool_result", tool_use_id: id, content }]);
const attachment = (value) => ({ type: "attachment", timestamp: at(0), attachment: value });

// Runs the meter over one transcript, or over several when the records come as an object.
function meter(t, records, flags = ["--sources", "--json"]) {
  const dir = tempDir(t);
  const folder = join(dir, "transcripts");
  mkdirSync(folder);
  writeFileSync(join(dir, "build-log.md"), LOG);
  for (const [name, lines] of Object.entries(Array.isArray(records) ? { s1: records } : records)) {
    writeFileSync(join(folder, `${name}.jsonl`), lines.map((line) => `${JSON.stringify(line)}\n`).join(""));
  }
  const r = runScript("scripts/token-meter.mjs", [join(dir, "build-log.md"), "--transcripts", folder, ...flags], { cwd: dir });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
}

const sourcesOf = (stdout) => JSON.parse(stdout).sources;
const find = (sources, name) => sources.find((s) => s.source === name);

// An early small result that four responses read, and a late large one that one response reads.
const RANKED = [
  reply("m1", at(1), [call("t1", "Read")]),
  result("t1", "a".repeat(400)),
  reply("m2", at(2)),
  reply("m3", at(3)),
  reply("m4", at(4), [call("t2", "Bash")]),
  result("t2", "b".repeat(800)),
  reply("m5", at(5)),
];

test("req-005-token-sources: AC-1 the larger carried source comes first, not the larger text", (t) => {
  const sources = sourcesOf(meter(t, RANKED));
  assert.deepEqual(sources, [
    { source: "result: Read", items: 1, characters: 400, carriedTokens: 400, share: 66.7 },
    { source: "result: Bash", items: 1, characters: 800, carriedTokens: 200, share: 33.3 },
  ]);
});

test("req-005-token-sources: AC-1 the larger of two results read equally often comes first", (t) => {
  const sources = sourcesOf(meter(t, [
    reply("m1", at(1), [call("t1", "Read"), call("t2", "Bash")]),
    result("t1", "a".repeat(40)),
    result("t2", "b".repeat(80)),
    reply("m2", at(2)),
  ]));
  assert.deepEqual(sources.map((s) => s.source), ["result: Bash", "result: Read"]);
});

test("req-005-token-sources: AC-1 a message id split over records counts each block once and is one response", (t) => {
  const sources = sourcesOf(meter(t, [
    user("u".repeat(40)),
    reply("m1", at(1), [text("r".repeat(80))]),
    reply("m1", at(1), [text("r".repeat(80))]),
    reply("m1", at(1), [call("t1", "Bash", { command: "c".repeat(20) })]),
    result("t1", "x".repeat(12)),
    reply("m1", at(1), [call("t2", "Bash", { command: "c".repeat(20) })]),
    result("t2", "x".repeat(12)),
    reply("m2", at(2)),
  ]));
  assert.deepEqual(find(sources, "user text"), { source: "user text", items: 1, characters: 40, carriedTokens: 20, share: 35.7 });
  assert.equal(find(sources, "reply text").items, 1);
  assert.equal(find(sources, "reply text").carriedTokens, 20);
  assert.equal(find(sources, "call: Bash").items, 2);
  assert.equal(find(sources, "call: Bash").carriedTokens, 10);
  // m1 made the calls, so only m2 reads the results.
  assert.equal(find(sources, "result: Bash").carriedTokens, 6);
});

test("req-005-token-sources: AC-1 only responses in the window count, and earlier text that they read counts", (t) => {
  const sources = sourcesOf(meter(t, [
    user("u".repeat(40)),
    reply("m0", at(50, "09")),
    reply("m1", at(1)),
    reply("m2", at(5, 11)),
    user("late"),
  ]));
  assert.deepEqual(sources, [{ source: "user text", items: 1, characters: 40, carriedTokens: 10, share: 100 }]);
});

test("req-005-token-sources: AC-1 a text carries only in its own file", (t) => {
  const sources = sourcesOf(meter(t, {
    a: [user("u".repeat(40)), reply("m1", at(1))],
    b: [reply("m2", at(2)), reply("m3", at(3))],
  }));
  assert.equal(find(sources, "user text").carriedTokens, 10);
});

test("req-005-token-sources: AC-1 synthetic calls and their results are skipped", (t) => {
  const sources = sourcesOf(meter(t, [
    reply("s1", at(1), [call("t1", "Bash", { command: "ls" })], "<synthetic>"),
    result("t1", "x".repeat(400)),
    { type: "queue-operation", content: "q".repeat(400) },
    { type: "api-request-blob", message: { role: "user", content: [text("q".repeat(400))] } },
    user("u".repeat(40)),
    reply("m1", at(2), [{ type: "thinking", thinking: "h".repeat(400) }]),
    reply("m2", at(3)),
  ]));
  assert.deepEqual(sources.map((s) => s.source), ["user text"]);
});

test("req-005-token-sources: AC-1 a Skill call and its text name the skill", (t) => {
  const sources = sourcesOf(meter(t, [
    reply("m1", at(1), [call("t1", "Skill", { skill: "a-skill" })]),
    result("t1", "ok"),
    user([text("s".repeat(40))], { isMeta: true, sourceToolUseID: "t1" }),
    reply("m2", at(2)),
  ]));
  assert.equal(find(sources, "call: Skill a-skill").items, 1);
  assert.deepEqual(find(sources, "result: Skill a-skill").characters, 42);
});

test("req-005-token-sources: AC-1 a new prompt snapshot replaces the one before it", (t) => {
  const snapshot = attachment({ type: "prompt_snapshot", systemPrompt: ["p".repeat(40)] });
  const sources = sourcesOf(meter(t, [snapshot, snapshot, reply("m1", at(1)), snapshot, reply("m2", at(2))]));
  assert.equal(find(sources, "attachment: prompt_snapshot").carriedTokens, 20);
});

test("req-005-token-sources: AC-1 the table holds 15 sources and one other row", (t) => {
  const calls = Array.from({ length: 17 }, (_, i) => `T${String(i).padStart(2, "0")}`);
  const out = meter(t, [
    reply("m1", at(1), calls.map((name) => call(name, name))),
    ...calls.map((name, i) => result(name, "x".repeat(400 - i * 4))),
    reply("m2", at(2)),
  ], ["--sources"]);
  const rows = out.slice(out.indexOf("| Source |")).trim().split("\n");
  assert.equal(rows[0], "| Source | Items | Characters | Carried tokens (est.) | Share |");
  assert.equal(rows.length, 18);
  assert.match(rows[2], /^\| result: T00 \| 1 \| 400 \| 100 \| \d+\.\d% \|$/);
  assert.match(rows[17], /^\| other \| 2 \| 676 \| 169 \| \d+\.\d% \|$/);
});

test("req-005-token-sources: AC-2 text before a compact summary stops counting there", (t) => {
  const sources = sourcesOf(meter(t, [
    user("u".repeat(40)),
    reply("m1", at(1)),
    user("s".repeat(80), { isCompactSummary: true }),
    reply("m2", at(2)),
    reply("m3", at(3)),
  ]));
  assert.equal(find(sources, "user text").carriedTokens, 10);
  assert.equal(find(sources, "compact summary").carriedTokens, 40);
});

test("req-005-token-sources: AC-2 a compact boundary cuts, and text between it and its summary still counts", (t) => {
  const sources = sourcesOf(meter(t, [
    user("u".repeat(40)),
    reply("m1", at(1)),
    { type: "system", subtype: "compact_boundary", content: "Compacted" },
    attachment({ type: "date", date: "d".repeat(8) }),
    user("s".repeat(80), { isCompactSummary: true }),
    reply("m2", at(2)),
  ]));
  assert.equal(find(sources, "user text").carriedTokens, 10);
  assert.equal(find(sources, "attachment: date").carriedTokens, 2);
  assert.equal(find(sources, "compact summary").carriedTokens, 20);
});

const MARKER = "SECRET-MARKER";
const MARKED = [
  user(MARKER),
  user([text(MARKER)]),
  attachment({ type: "hook_additional_context", hookName: "PostToolUse:Bash", content: [MARKER] }),
  attachment({ type: "made_up_type", note: MARKER }),
  attachment({ type: `odd|<type>\n${"y".repeat(80)}`, content: MARKER }),
  reply("m1", at(1), [text(MARKER), { type: "thinking", thinking: MARKER }, call("t1", "Bash", { command: MARKER })]),
  result("t1", [text(MARKER)]),
  result("t-unknown", MARKER),
  reply("m2", at(2)),
  user(MARKER, { isCompactSummary: true }),
  reply("m3", at(3)),
];

test("req-005-token-sources: AC-3 the output holds names and counts and no message text", (t) => {
  for (const flags of [["--sources"], ["--sources", "--json"]]) {
    const out = meter(t, MARKED, flags);
    assert.doesNotMatch(out, new RegExp(MARKER));
    for (const name of ["user text", "reply text", "call: Bash", "result: Bash", "compact summary",
      "attachment: hook_additional_context PostToolUse:Bash", "attachment: made_up_type"]) {
      assert.ok(out.includes(name), `${name} is missing`);
    }
    assert.ok(out.includes(`attachment: odd__type__${"y".repeat(49)}`), out);
    assert.ok(!out.includes("y".repeat(50)), out);
  }
});

test("req-005-token-sources: AC-3 without --sources the output stays the same", (t) => {
  assert.equal(meter(t, MARKED, []), `| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 3 | 300 | 0 | 303 | 3 |
| Total | 3 | 300 | 0 | 303 | 3 |
`);
  const row = { uncached: 3, cacheRead: 300, cacheWrite: 0, total: 303, responses: 3 };
  assert.equal(meter(t, MARKED, ["--json"]), `${JSON.stringify({ phases: [{ phase: "P0", ...row }], total: row })}\n`);
  assert.ok(meter(t, MARKED, ["--sources"]).startsWith(meter(t, MARKED, [])));
});
