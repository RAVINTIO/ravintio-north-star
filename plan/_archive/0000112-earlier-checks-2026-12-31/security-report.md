---
title: "Security Report - earlier-checks"
summary: "Findings of the diff review for the earlier checks bundle."
---
# Security Report - earlier-checks

**Feature:** 0000112-earlier-checks
**Version:** 0.55.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | data exposure | `token-meter.mjs` | `--sources` reads whole transcripts, which can hold secrets. It prints counts and names only. Each name loses unusual characters and stops at 60. A test with a secret-like string checks the output | None | mitigated |
| S-002 | low | availability | `token-meter.mjs` | An attachment with an unexpected shape, such as a `files` value that is no list, can stop the report. The script writes no file, so no data is lost | None | accepted |
| S-003 | informational | file reads | `size-caps.mjs` | The `doc` path in a manifest can point outside the repo. The script prints the path and a word count, never the text. A repo author writes the manifest | None | accepted |
| S-004 | informational | input handling | `consistency-check.mjs` | The check turns each `update_when` glob into a pattern with the shared `globToRegex`. A repo author writes the globs | None | accepted |

The bundle adds no dependency, no network call, and no file write.
