# Security Report - progress-watch

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000101-progress-watch
**Version:** 0.49.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`progress-watch.mjs`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | injection | `progress-watch.mjs` | The script calls `gh` with an argument array, and checks the repo, branch, and feature id | None | mitigated |
| S-002 | informational | injection | `progress-watch.mjs` | The output holds no pull request title, and check names lose control characters | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| Instructions in relayed text | A crafted check name in a workflow | The orchestrator | low | low | The name keeps 80 characters at most, and the dispatch rule asks for a summary | none |

## Risk register cross-check

- R-001: accepted. The watch covers background runs only.
- R-002: mitigated. The script skips up to 9 failed polls in a row.

## Recommendations

1. None before production.
