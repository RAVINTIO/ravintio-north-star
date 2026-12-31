# Changelog (0000111-run-logs-and-drafts, 31 Dec 2026)

**Feature:** Run logs and drafts
**Version:** 0.54.0
**PR:** [#72](https://github.com/RAVINTIO/ravintio-north-star/pull/72). The north-star skill sets the link in its post-merge commit

## What changed

- `build-log-mark.mjs GREEN {unit} -- {command}` runs the check of the unit. It logs the line only when the check passes.
- A lock guards each build log write, so parallel subagents log their own `RED` and `GREEN` with real times.
- A docs unit needs a `GREEN` line and no `RED` line.
- The log scripts refuse a typed time in any of these places:
  - a line
  - a note
  - a unit name
- `p0-draft.mjs` marks a gap for each stale fact outside this list. It fills the listed facts from current sources:
  - the problem
  - the goal
  - the branch-point commits
- A draft never copies any of these facts:
  - a test count
  - an exit code
  - a `verified` outcome
- These steps refuse a leftover gap:
  - the design confirmation
  - the consistency check
  - the archive
  - the PR request
- `remeasure-draft.mjs` sets the `Achieved` time only when no other roadmap row is open.
- The PR body no longer holds the front matter of the evidence file.
- The ship step sets the version in `ravintio-north-star/component.yml`. That file stayed at 0.18.0 in every release since the import. An override in `ravintio-overrides/instructions/` states the rule, and a pack test checks it.

## Why

The run log and the drafts stated things that no check confirmed. The human asked for true logs and fresh facts.

## Deviations

- `GREEN` now needs its check command. A call in the old form exits 2 and prints the new form.
- The changelog and build report drafts also mark a gap for each count. The plan named the P0, P1, and P3 drafts only.
- The human reported the old pack version during P3. The agent added that fix to this bundle.

## Validation results

- Full suite in a clean clone: 410 passed, 0 failed, 2 skipped.
- One subagent logged its own markers in this run. Its `RED` and `GREEN` stand 158 seconds apart.
- A draft for roadmap row 57 in a scratch clone held a gap for each stale fact that the script knows.
- Judgements such as "none new, none inherited" stay as text in a P3 draft, so the agent must check each one.

## Skipped phases

None
