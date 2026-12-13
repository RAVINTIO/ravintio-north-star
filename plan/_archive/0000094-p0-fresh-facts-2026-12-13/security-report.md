# Security Report - p0-fresh-facts

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000094-p0-fresh-facts
**Version:** 0.44.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/p0-draft.mjs`, `scripts/run-facts.mjs`, and `tests/p0-draft.test.mjs`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | injection | `scripts/p0-draft.mjs` | The swaps build regular expressions from ids and counts. Each value comes from a 7-digit match or a `Number`, so it holds no pattern character | None | mitigated |
| S-002 | informational | file read | `scripts/run-facts.mjs` | `remeasures` reads one fixed path under the repo root and returns an empty list when it is missing | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A wrong fact in a draft | A swap hits a list that is no comparison | `p0-draft.mjs` | low | low | The swap needs every id in the record and the like run's comparison run in the list | none |

## Risk register cross-check

- R-001 (wrong list): mitigated. The dry run left the 0000066 and 0000067 list as it was.
- R-002 (section shape): accepted. The reader skips a section with no `Total` row.

## Recommendations

1. None before production.
