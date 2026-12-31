---
title: "Acceptance evidence - 0000111-run-logs-and-drafts"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000111-run-logs-and-drafts

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 410 passed, 0 failed, 2 skipped (the `.claude` copy tests) |
| Full suite, working tree | 412 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Tested GREEN | verified | `ravintio-north-star/tests/true-markers.test.mjs:23`. In this run, the script also refused `GREEN` for U4 while its docs check failed |
| REQ-001 AC-2 Parallel writers | verified | `ravintio-north-star/tests/true-markers.test.mjs:59`. One subagent and the lead also logged to the same file in this run |
| REQ-001 AC-3 Docs unit | verified | `ravintio-north-star/tests/true-markers.test.mjs:83`, and unit U4 of this run |
| REQ-002 AC-1 Typed time | verified | `ravintio-north-star/tests/true-markers.test.mjs:95`, and a direct call that exited 2 |
| REQ-002 AC-2 Other numbers | verified | `ravintio-north-star/tests/true-markers.test.mjs:107`, and a direct call that exited 0 |
| REQ-003 AC-1 Drafted facts | verified | `ravintio-north-star/tests/draft-gaps.test.mjs:36`, and a P0 and P1 draft for roadmap row 57 in a scratch clone |
| REQ-003 AC-2 Drafted reports | verified | `ravintio-north-star/tests/draft-gaps.test.mjs:118`, and a P3 draft in the same clone. A written judgement still carries over as text |
| REQ-003 AC-3 Leftover gap | verified | `ravintio-north-star/tests/draft-gaps.test.mjs:142`. In the clone, the confirmation and the consistency check also refused. The archive has a test only |
| REQ-004 AC-1 Open rows | verified on fixtures | `ravintio-north-star/tests/remeasure-draft.test.mjs:190` |
| REQ-004 AC-2 Loop end | verified on fixtures | `ravintio-north-star/tests/remeasure-draft.test.mjs:206` |
| REQ-005 AC-1 Pack repo | verified | `ravintio-north-star/tests/pack-version.test.mjs:22`. The ship step of this run sets both files |
| REQ-005 AC-2 Consumer repo | verified | `ravintio-north-star/tests/pack-version.test.mjs:37`, and the pack suite in a consumer copy |

## Docs edit pass

- Cycles: 3, in one subagent. It moved packed lists into bullets and changed no meaning.
- The lead added the pack version text after the pass and checked it inline.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
