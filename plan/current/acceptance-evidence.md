---
title: "Acceptance evidence - 0000110-guards-and-queue"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000110-guards-and-queue

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 385 passed, 0 failed, 2 skipped (the `.claude` copy tests) |
| Full suite, working tree | 387 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and hooks and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Split calls | verified on a scratch clone | `plan/backlog/0000104-merge-guard-reads/merge-guard-reads.test.mjs:304`. The unpatched hook misses 18 of the 19 forms, and the patched hook blocks all 19 |
| REQ-001 AC-2 Reads and shapes | verified on a scratch clone | the same file: 212 passed. The 32 tests of `merge-guard.test.mjs` also passed |
| REQ-001 AC-3 Live hook | verified | `git diff origin/main` on the hooks folder is empty, and `.claude/` holds the same file |
| REQ-002 AC-1 Code fence | verified | `ravintio-north-star/tests/build-speed.test.mjs:58`, and a move on a copy of the real north star with a fence added |
| REQ-002 AC-2 Line endings | verified | `ravintio-north-star/tests/build-speed.test.mjs:70`. The same copy used CRLF, and every line kept it |
| REQ-002 AC-3 Open fence | verified | `ravintio-north-star/tests/build-speed.test.mjs:85` |
| REQ-003 AC-1 Empty cell | verified on fixtures | `ravintio-north-star/tests/post-squash.test.mjs:71` |
| REQ-003 AC-2 Filled cell | verified on fixtures | `ravintio-north-star/tests/post-squash.test.mjs:85` |
| REQ-004 AC-1 Private address | verified | `ravintio-north-star/tests/run-scripts.test.mjs:295`, and a run start in a scratch clone |
| REQ-004 AC-2 Noreply address | verified | `ravintio-north-star/tests/run-scripts.test.mjs:306`, and a run start in a scratch clone |
| REQ-004 AC-3 Other host | verified | `ravintio-north-star/tests/run-scripts.test.mjs:306` |

## Docs edit pass

- Mode: one fresh-context subagent on the primary tier. It edited ADR-0081, the architecture overview, the decisions index, and the changelog. Cycles: 1. Final `prose-check.mjs` exit code: 0.
