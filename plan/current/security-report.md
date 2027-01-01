---
title: "Security Report - risk-and-recovery"
summary: "Findings of the diff review for this bundle."
---
# Security Report - risk-and-recovery

**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | high | oversight | `risk-rate.mjs` | A test name hid a workflow, a migration, and a manifest from the rating. Common sign-in and money names also rated medium. The independent review found both | Rate each of those paths high, with a test for each | mitigated |
| S-002 | high | oversight | `main-health.mjs` | A revert that healed nothing counted as healthy, because its parent was the broken merge | Compare with the last healthy commit through `--base` | mitigated |
| S-003 | medium | oversight | `independent-review.md` | A file cannot prove who wrote the verdict. The rule says that the lead never sets one, and the hash ties the verdict to the code | Read the review in the archive of the PR | accepted |
| S-004 | low | injection | `revert-merge.mjs`, `risk-rate.mjs` | The scripts pass each path and sha to git as an argument, never through a shell. They refuse a malformed sha or id | None | mitigated |

The bundle adds no dependency. It adds one gate before the merge and removes none. The new network calls only read, apart from the one rerun that the recovery steps name.
