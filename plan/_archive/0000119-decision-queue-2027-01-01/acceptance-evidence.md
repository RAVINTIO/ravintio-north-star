---
title: "Acceptance evidence - 0000119-decision-queue"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000119-decision-queue

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 492 passed, 0 failed, 2 skipped |
| Full suite, working tree | 494 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Ask | verified | `decision-queue.test.mjs` runs the script on a scratch repo and reads both files |
| REQ-001 AC-2 Answer | verified | the same file, by hand and through the script |
| REQ-001 AC-3 Refusal | verified | the same file, with six wrong calls |
| REQ-002 AC-1 Free row | verified | the same file |
| REQ-002 AC-2 Answered row | verified | the same file |
| REQ-002 AC-3 Nothing free | verified | the same file, exit codes 3 and 4 |
| REQ-003 AC-1 Nudge | verified on fixtures | the same file runs the hook of the pack source. The live hook is the old one |
| REQ-003 AC-2 Loop stop | verified on fixtures | the same file |
| REQ-003 AC-3 No free row | verified on fixtures | the same file |
| REQ-004 AC-1 Walk | verified | the same file, in a real git repo, and the scratch repos of the reviewer |
| REQ-004 AC-2 Early resume | verified | the same file |

## Docs edit pass

- Cycles: 1, inline. It split two long sentences.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
