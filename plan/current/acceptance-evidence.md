---
title: "Acceptance evidence - 0000123-unattended-trial"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000123-unattended-trial

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 550 passed, 0 failed, 2 skipped, as the reviewer ran it on the final code |
| Full suite, working tree | 552 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 to AC-3 | verified | `trial-fixes.test.mjs` |
| REQ-002 AC-1, AC-2 | verified | `trial-fixes.test.mjs` reads both rule texts |
| REQ-003 AC-1 to AC-3 | verified | `trial-fixes.test.mjs`, `post-squash.test.mjs` |
| REQ-004 AC-1 | verified | `trial-fixes.test.mjs`. The live write hook stays the old copy until the human runs setup |
| REQ-005 AC-1 to AC-3 | verified | `trial-fixes.test.mjs` |

## Docs edit pass

- The overview, the index, and the pipeline reference name the new checks and ADR-0093.
