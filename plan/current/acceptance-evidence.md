---
title: "Acceptance evidence - 0000114-language-standards"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000114-language-standards

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 456 passed, 0 failed, 2 skipped |
| Full suite, working tree | 458 passed, 0 failed, before the claim corrections |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 No placeholder | verified | `ravintio-north-star/tests/library-standards.test.mjs:12` |
| REQ-001 AC-2 Sources | verified | `ravintio-north-star/tests/library-standards.test.mjs:29`, once for each of 15 languages |
| REQ-001 AC-3 True claims | verified on a sample | Two subagents checked 212 claims against the cited pages. 203 held, and they corrected 9 |
| REQ-002 AC-1 Failure path | verified | Run 52926636772: the planned job failed, and `ci-lanes.mjs nightly` exited 1 and named it |
| REQ-002 AC-2 Pass path | verified | Run 52926865803: the Windows and macOS jobs passed, and `ci-lanes.mjs nightly` exited 0 |

## Source checks

- 346 of 348 source links returned 200 before the corrections. Two `gnu.org` links returned 403 to the script.
- `gh api` read the archive flag of 132 repositories. No preferred library has an archived one.

## Docs edit pass

- Cycles: 1, in the two subagents that checked the claims. They reworded unclear cells in seven languages.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
