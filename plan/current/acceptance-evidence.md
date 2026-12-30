---
title: "Acceptance evidence - 0000103-build-faster"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000103-build-faster

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 318 passed, 0 failed, 2 skipped (the `.claude` copy tests) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/skills/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Bundle rule | rule verified, no live run | `ravintio-north-star/tests/build-speed.test.mjs:10` |
| REQ-001 AC-2 Shared branch | rule verified, no live run | `ravintio-north-star/tests/build-speed.test.mjs:10`. This run built its units inline |
| REQ-001 AC-3 CI lanes | rule verified, no live run | `ravintio-north-star/tests/build-speed.test.mjs:18` |
| REQ-002 AC-1 Queued goal | verified | `ravintio-north-star/tests/build-speed.test.mjs:33` |
| REQ-002 AC-2 Empty queue | verified | `ravintio-north-star/tests/build-speed.test.mjs:46` |
| REQ-003 AC-1 Run row | verified | `ravintio-north-star/tests/build-speed.test.mjs:84`. The script also read the 15 runs of event-storming from 2026-12-30 |
| REQ-003 AC-2 Date filter | verified | `ravintio-north-star/tests/build-speed.test.mjs:92` |
| REQ-003 AC-3 Bad input | verified | `ravintio-north-star/tests/build-speed.test.mjs:92` |
| REQ-004 AC-1 Light plan | verified | `ravintio-north-star/tests/build-speed.test.mjs:108` |
| REQ-004 AC-2 Full plan | verified | `ravintio-north-star/tests/build-speed.test.mjs:108` |
| REQ-004 AC-3 Batched markers | verified | `ravintio-north-star/tests/build-speed.test.mjs:115` |

## Docs edit pass

- Mode: inline. Cycles: 1. Final `prose-check.mjs` exit code: 0.
