---
title: "Security Report - run-logs-and-drafts"
summary: "Findings of the diff review for the run logs and drafts bundle."
---
# Security Report - run-logs-and-drafts

**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | command use | `build-log-mark.mjs` | The script runs a command from its arguments. It uses an argument array and no shell. The caller can already run that command | None | accepted |
| S-002 | low | data exposure | `build-log-mark.mjs` | A failed check prints up to 20 lines of its output to stderr. The log never holds them | None | accepted |
| S-003 | low | availability | `build-log-write.mjs` | Two writers that find the same old lock can both remove it, and a line can then go missing. It needs a crash and two writers in the same moment | None | accepted |
| S-004 | informational | command use | `run-facts.mjs` | `git log` takes a path from an archived plan after `--`, so the path never reads as an option | None | mitigated |
| S-005 | informational | file writes | `version-files.mjs` | The new list entry resolves inside the repo root, and the script refuses a path outside it | None | mitigated |

The bundle adds no dependency and no network call.
