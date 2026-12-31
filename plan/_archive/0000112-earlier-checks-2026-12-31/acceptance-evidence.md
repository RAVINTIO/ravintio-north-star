---
title: "Acceptance evidence - 0000112-earlier-checks"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000112-earlier-checks

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 436 passed, 0 failed, 2 skipped |
| Full suite, working tree | 438 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Room list | verified | `ravintio-north-star/tests/size-caps.test.mjs:22`, and a direct call that printed five capped texts |
| REQ-001 AC-2 Low room | verified on fixtures | `ravintio-north-star/tests/size-caps.test.mjs:38`. No text in this repo has less than 5% room now |
| REQ-001 AC-3 Over a cap | verified on fixtures | `ravintio-north-star/tests/size-caps.test.mjs:47` |
| REQ-002 AC-1 Room | verified | `ravintio-north-star/tests/trimmed-text.test.mjs:75` and line 83. The bodies hold 58,528 of 62,100 characters, and the overview holds 755 of 800 words |
| REQ-002 AC-2 Rules kept | verified | `ravintio-north-star/tests/trimmed-text.test.mjs:88` checks the rule ids. The docs edit pass compared the text and restored one lost rule that has no id |
| REQ-003 AC-1 Missing doc | verified on fixtures | `ravintio-north-star/tests/planned-docs.test.mjs:23` |
| REQ-003 AC-2 Named doc | verified | `ravintio-north-star/tests/planned-docs.test.mjs:34`, and a clean consistency check on the plan of this run |
| REQ-003 AC-3 No manifests | verified on fixtures | `ravintio-north-star/tests/planned-docs.test.mjs:38` |
| REQ-004 AC-1 Command named | verified | `ravintio-north-star/skills/ravintio-implement/SKILL.md:71` |
| REQ-005 AC-1 Ranking | verified | `ravintio-north-star/tests/token-sources.test.mjs:64`, and a direct call on the transcripts of this run |
| REQ-005 AC-2 Compaction | verified on fixtures | `ravintio-north-star/tests/token-sources.test.mjs:165` |
| REQ-005 AC-3 No text | verified on fixtures | `ravintio-north-star/tests/token-sources.test.mjs:206` |

## Docs edit pass

- Cycles: 1, in one subagent. It changed six files.
- It restored one rule in the plan skill: the branch-point reread comes before the execution plan.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
