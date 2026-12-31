# Changelog (0000105-self-applied-speed, 31 Dec 2026)

**Feature:** Self-applied build speed
**Version:** 0.52.0
**PR:** [#70](https://github.com/RAVINTIO/ravintio-north-star/pull/70). The north-star skill sets the link in its post-merge commit

## What changed

- Every setup run adds a missing `## Next goals` section to `plan/north-star.md`. In a terminal, it offers the `fast` speed and changes the speed only after a yes.
- `ci-lanes.mjs measure` prints the median time per CI job and flags slow suites by name. It also estimates the saving. For a saving under 3 minutes, it prints `Move nothing`.
- A nightly workflow template ships, and `ci-lanes.md` gives the steps to use it. The workflow starts on `schedule` and `workflow_dispatch` only.
- `ci-lanes.mjs nightly` names a failed nightly run. The fix for it becomes the first row of the next bundle.
- No PR holds records alone. The last bundle carries the final report, and the records of its merge wait for the next bundle.
- A session start fetches and warns about a stale clone. The check changes no branch or work-tree file.
- Backlog 0000104 holds a tested `merge-guard` patch for the human to apply.

## Why

A product repo needed a prompt from the human for each build-speed step. The human asked for the pack to apply them itself.

## Deviations

- The north star step runs on every setup run, not only on an update. An update from an older pack would skip it otherwise.
- After the loop ends, the roadmap row of the last bundle reads `active`. Resume detection prints `roadmap: records pending` for it only after the status returns to `active`.

## Validation results

- Full suite in a clean clone: 379 passed, 0 failed, 2 skipped.
- The patched `merge-guard` passed 216 tests on a scratch copy. The live hook has no change.
- Four parallel subagents built the bundle on one branch with no clash.
- `setup.ps1 --update` did not run, and no repo has a nightly run yet.

## Found on the way

- Backlog 0000109: the live `merge-guard` misses a merge call when quotes split a word.
- Backlog 0000106: `goal-next.mjs` reads a heading inside a code fence as real, and changes CRLF line endings to LF.

## Skipped phases

None
