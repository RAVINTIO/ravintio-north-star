---
title: "Acceptance evidence - 0000105-self-applied-speed"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000105-self-applied-speed

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 379 passed, 0 failed, 2 skipped (the `.claude` copy tests) |
| Full suite, working tree | 381 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and hooks and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Missing section | verified | `ravintio-north-star/tests/north-star-update.test.mjs:27`, and an update from an older pack at `ravintio-north-star/tests/north-star-update.test.mjs:169`. `setup.ps1 --update` did not run |
| REQ-001 AC-2 Speed offer | verified | `ravintio-north-star/tests/north-star-update.test.mjs:106` |
| REQ-001 AC-3 Agreed speed | verified | `ravintio-north-star/tests/north-star-update.test.mjs:130`. A subagent also typed a yes in a pseudo-terminal through both setup files |
| REQ-002 AC-1 Measured move | verified on fixtures | `ravintio-north-star/tests/ci-lanes.test.mjs:44` and `ravintio-north-star/tests/ci-lanes.test.mjs:60`. A live read of this repo printed `Move nothing` |
| REQ-002 AC-2 Triggers | verified | `ravintio-north-star/tests/ci-lanes.test.mjs:259` |
| REQ-002 AC-3 Failed nightly | verified on fixtures | `ravintio-north-star/tests/ci-lanes.test.mjs:210`. No repo has a nightly run yet |
| REQ-003 AC-1 Loop end | rule verified | `ravintio-north-star/tests/feature-pr-records.test.mjs:11`. This bundle's own PR carries the final report |
| REQ-003 AC-2 Merged row | verified | `ravintio-north-star/tests/feature-pr-records.test.mjs:44` |
| REQ-004 AC-1 Stale clone | verified | `ravintio-north-star/tests/clone-check.test.mjs:109` and `ravintio-north-star/tests/clone-check.test.mjs:128` |
| REQ-004 AC-2 Uncommitted work | verified | `ravintio-north-star/tests/clone-check.test.mjs:154` |
| REQ-004 AC-3 Offline | verified | `ravintio-north-star/tests/clone-check.test.mjs:181` |
| REQ-005 AC-1 Reads pass | verified on a scratch copy | `plan/backlog/0000104-merge-guard-reads/merge-guard-reads.test.mjs`: 184 passed |
| REQ-005 AC-2 Writes blocked | verified on a scratch copy | the same file, and the 32 tests of `merge-guard.test.mjs` |
| REQ-005 AC-3 Live hook | verified | `git diff origin/main` on the hook and its test is empty |
| REQ-006 AC-1 No clash | verified | four subagents ran together from 06:31 to 06:37 UTC. Each one wrote only its own files |
| REQ-006 AC-2 Times | not-verifiable | `lead-time.mjs` needs the merge time. The final reply reports all four values |

## Docs edit pass

- Mode: one fresh-context subagent on the primary tier. It edited ADR-0080, the architecture overview, and the changelog. Cycles: 1. Final `prose-check.mjs` exit code: 0.
