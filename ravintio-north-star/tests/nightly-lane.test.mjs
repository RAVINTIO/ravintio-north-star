// req-002-nightly-lane: this repo's nightly workflow (0000113, ADR-0084).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, SOURCE_ONLY } from "./helpers.mjs";

const workflow = () => readFileSync(join(PACK, "..", ".github/workflows/nightly.yml"), "utf8").replace(/\r\n/g, "\n");

test("req-002-nightly-lane: AC-1 it starts on a schedule or by hand only, and only reads", SOURCE_ONLY, () => {
  const text = workflow();
  const on = text.split(/^on:\n/m)[1].split(/^\S/m)[0];
  assert.deepEqual([...on.matchAll(/^  ([a-z_]+):/gm)].map((m) => m[1]), ["schedule", "workflow_dispatch"]);
  assert.match(text, /^permissions:\n  contents: read$/m);
  assert.doesNotMatch(text, /: write\b|secrets\./);
});

test("req-002-nightly-lane: the jobs are bounded, pinned, and cover Windows and macOS", SOURCE_ONLY, () => {
  const text = workflow();
  const jobs = text.split(/^jobs:\n/m)[1].split(/^  (?=[a-z0-9-]+:$)/m).filter((part) => /^[a-z0-9-]+:\n/.test(part));
  assert.deepEqual(jobs.map((part) => part.split(":")[0]), ["setup-windows", "pack-tests-macos", "prove-failure"]);
  for (const part of jobs) assert.match(part, /timeout-minutes: \d+/);
  assert.match(jobs[0], /runs-on: windows-latest/);
  assert.match(jobs[1], /runs-on: macos-latest/);
  const pin = readFileSync(join(PACK, "hooks/ravintio.yml"), "utf8").match(/actions\/checkout@[0-9a-f]{40}/)[0];
  assert.equal(text.split("uses:").length, text.split(pin).length);
});

test("req-002-nightly-lane: AC-2 only a manual start with prove_failure runs the failing job", SOURCE_ONLY, () => {
  const text = workflow();
  assert.match(text, /prove_failure:\n(?: {8}.*\n)*? {8}type: boolean\n {8}default: false\n/);
  assert.match(text.split("  prove-failure:\n")[1], /^    if: github\.event_name == 'workflow_dispatch' && inputs\.prove_failure$/m);
});
