---
title: "Security Report - guards-and-queue"
summary: "Findings of the diff review for the guards and goal queue bundle."
---
# Security Report - guards-and-queue

**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | medium | access control | `merge-guard.mjs` | The live hook still misses a merge call with split words. The fault predates this bundle | The human applies the patch in backlog 0000104 | open, not caused by this bundle |
| S-002 | low | access control | `merge-guard.patch` | A merge call built from a variable, a substitution, or an escape code passes the patched hook | Branch protection on `main` covers it | accepted |
| S-003 | low | data exposure | `run-start.mjs` | The check reads the commit email. The output names the role and never the address. A test covers it | None | mitigated |
| S-004 | informational | file write | `goal-next.mjs` | The script writes `plan/north-star.md`. It refuses a symlink and a fence with no end | None | mitigated |
| S-005 | informational | command use | `run-start.mjs` | The script calls `git` with an argument array and no shell | None | mitigated |

Neither copy of `merge-guard.mjs` has a change. The bundle adds no dependency.
