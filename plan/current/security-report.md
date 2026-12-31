---
title: "Security Report - language-standards"
summary: "Findings of the diff review for the language standards bundle."
---
# Security Report - language-standards

**Feature:** 0000114-language-standards
**Version:** 0.57.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | supply chain | `library-standards/` | A preferred library steers what an agent installs. `gh api` read the archive flag of all 132 cited repositories, and no preferred library has an archived one | Read the check date before a dependency choice | mitigated |
| S-002 | informational | prompt injection | `library-standards/` | Subagents wrote the files from web pages. The README of `Tarmil/FSharp.SystemTextJson` holds a string that tries to make an AI model refuse, and both subagents ignored it. The F# file still cites that repository, so a later agent can meet the string. The lead read all 30 files and found no instruction from a page | None | mitigated |
| S-003 | informational | links | `library-standards/` | Every source link uses `https`, and a test checks this | None | mitigated |

The bundle adds no dependency, no script, and no network call.
