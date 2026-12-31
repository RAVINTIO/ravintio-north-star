# Changelog (0000111-run-logs-and-drafts, 31 Dec 2026)

**Feature:** Run logs and drafts
**Version:** 0.54.0
**PR:** pending. The north-star skill sets the link in its post-merge commit

## What changed

- `build-log-mark.mjs GREEN {unit} -- {command}` runs the check of the unit. It logs the line only when the check passes.
- A lock guards each build log write, so parallel subagents log their own `RED` and `GREEN` with real times.
- A docs unit needs a `GREEN` line and no `RED` line.
- The log scripts refuse a typed time in a line, a note, or a unit name.
- `p0-draft.mjs` fills the problem, the goal, and the branch-point commits from current sources. It marks a gap for each other stale fact.
- A draft never copies a test count, an exit code, or a `verified` outcome.
- The design confirmation, the consistency check, the archive, and the PR request refuse a leftover gap.
- `remeasure-draft.mjs` sets the `Achieved` time only when no other roadmap row is open.
- The PR body no longer holds the front matter of the evidence file.

## Why

The run log and the drafts stated things that no check confirmed. The human asked for true logs and fresh facts.

## Deviations

- `GREEN` now needs its check command. A call in the old form exits 2 and prints the new form.
- The changelog and build report drafts also mark a gap for each count. The plan named the P0, P1, and P3 drafts only.

## Validation results

- Full suite in a clean clone: 407 passed, 0 failed, 2 skipped.
- One subagent logged its own markers in this run. Its `RED` and `GREEN` stand 158 seconds apart.
- A draft for roadmap row 57 in a scratch clone held a gap for each stale fact that the script knows.
- Judgements such as "none new, none inherited" stay as text in a P3 draft, so the agent must check each one.

## Skipped phases

None
