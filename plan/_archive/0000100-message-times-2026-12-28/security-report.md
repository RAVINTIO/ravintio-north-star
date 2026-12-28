# Security Report - message-times

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (three Stop hooks)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | data exposure | `check-reply-prefix.mjs` | The log holds the first 80 characters of a miss, in a local file that git ignores | None | mitigated |
| S-002 | informational | injection | `check-reply-prefix.mjs` | The warning quotes 40 characters, with control characters removed | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A crafted message in the warning | Text in the transcript | `check-reply-prefix.mjs` | low | low | The hook cuts the quote and removes control characters | none |

## Risk register cross-check

- R-001: accepted. The margin covers a short gap.
- R-002: mitigated. The scan starts again at the Stop hook feedback.

## Recommendations

1. None before production.
