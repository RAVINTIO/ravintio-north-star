---
title: "Acceptance evidence - 0000118-goal-contract"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000118-goal-contract

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 470 passed, 0 failed, 2 skipped |
| Full suite, working tree | 472 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 All pass | verified | `goal-check.test.mjs` runs the script on a scratch repo and reads the status |
| REQ-001 AC-2 One fails | verified | the same file, with a check that exits 1 |
| REQ-001 AC-3 Unproven | verified | the same file, with a `human` check |
| REQ-002 AC-1 Row with no outcome | verified | the same file, with a stray row and a wrong id |
| REQ-002 AC-2 Weak check | verified | the same file, with five weak commands |
| REQ-002 AC-3 Clean | verified | `goal-check.mjs lint` printed `clean` on the roadmap of this repo |
| REQ-003 AC-1 Brief | verified | the agent printed the brief in chat and did not wait |
| REQ-004 AC-1 P0 draft | verified on fixtures | `draft-gaps.test.mjs` |
| REQ-004 AC-2 Ship draft | verified on fixtures | `draft-gaps.test.mjs` |
| REQ-004 AC-3 Size | verified on fixtures | `size-caps.test.mjs` |

## Docs edit pass

- Cycles: 1, inline. It split one long sentence and reworded one passive.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
