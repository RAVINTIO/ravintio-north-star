---
title: "Security Report - self-applied-speed"
summary: "Findings of the diff review for the self-applied build speed bundle."
---
# Security Report - self-applied-speed

**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | medium | access control | `merge-guard.mjs` | The live hook misses a merge call with quotes inside a word, or with a flag between `pr` and the verb. The fault predates this bundle | Fix it from backlog 0000109 | open, not caused by this bundle |
| S-002 | low | context injection | `clone-check.mjs` | The session hook puts the output in the model context. The script prints fixed text, numbers, and ids that pass a pattern. A test covers a hostile branch name | None | mitigated |
| S-003 | low | output injection | `ci-lanes.mjs` | Job names come from GitHub. The script strips control characters, escapes the pipe, and cuts long names | None | mitigated |
| S-004 | informational | file write | `north-star-update.mjs` | The script writes `plan/north-star.md`. It skips a symlink, and only a yes typed in a terminal changes the speed | None | mitigated |
| S-005 | informational | network | `auto-trigger-orchestrator.mjs` | Each session start now fetches from `origin`, with no prompt and a time limit | None | accepted |

The live `merge-guard.mjs` has no change. The bundle adds no dependency, and no script runs a shell.
