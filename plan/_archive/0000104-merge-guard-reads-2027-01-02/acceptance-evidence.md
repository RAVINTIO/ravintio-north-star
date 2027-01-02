---
title: "Acceptance evidence - 0000104-merge-guard-reads"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000104-merge-guard-reads

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 762 passed, 0 failed, 2 skipped |
| Full suite, working tree | 764 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 | verified | `merge-guard-reads.test.mjs`. The live hook also passed a `gh api` GET that reads the merge setting |
| REQ-001 AC-2 | verified | `merge-guard.test.mjs`. The reviewer compared both hooks on 3,000,000 commands, and no write newly passes |
| REQ-001 AC-3 | verified | `merge-guard-reads.test.mjs` |
| REQ-002 AC-1 | verified | `hook-enforcement.md:17` |
| REQ-002 AC-2 | verified | `plan/backlog/index.md` no longer lists 0000104 |

## Docs edit pass

- The README, the hook standard, the overview, and ADR-0094 name the reads that pass.
