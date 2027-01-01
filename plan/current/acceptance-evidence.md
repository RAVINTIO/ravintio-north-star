---
title: "Acceptance evidence - 0000122-live-trial"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000122-live-trial

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 538 passed, 0 failed, 2 skipped |
| Full suite, working tree | 540 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 to AC-3 | verified | `run-scripts.test.mjs`, `live-trial.test.mjs`, and `ship-draft.test.mjs`. Eleven sample repos also ran their first row |
| REQ-002 AC-1 to AC-3 | verified | `live-trial.test.mjs`. Seven unattended sessions also merged a PR on the stand-in |
| REQ-003 AC-1 to AC-3 | verified | `live-trial.test.mjs`. The judge also passed the first unattended run in `plan/trial-record.json` |

## Docs edit pass

- `README.md` gained the section on a sample trial. The overview and the index name the kit and ADR-0092.
