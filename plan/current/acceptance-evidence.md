---
title: "Acceptance evidence - 0000120-risk-and-recovery"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000120-risk-and-recovery

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 514 passed, 0 failed, 2 skipped |
| Full suite, working tree | 516 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 to AC-3 | verified | `risk-and-recovery.test.mjs`, with 23 risky changes, each in a real git repo |
| REQ-002 AC-1 to AC-3 | verified | `risk-and-recovery.test.mjs` and `run-scripts.test.mjs`. This bundle passed the gate with its own review |
| REQ-003 AC-1, AC-2 | verified | `risk-and-recovery.test.mjs` with a fake `gh`. The script also read the real merge of PR #80 as healthy |
| REQ-003 AC-3 | verified | `risk-and-recovery.test.mjs`. The reviewer also reverted PR #80 in a clone, and 470 tests passed there |

## Docs edit pass

- `docs/architecture-overview.md` and `docs/decisions-index.md` name the three new scripts and ADR-0090.
- No live revert ran on GitHub, because no merge broke `main`.
