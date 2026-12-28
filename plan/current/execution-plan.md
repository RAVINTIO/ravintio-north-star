# Execution Plan - meter-synthetic-records

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000098-meter-synthetic-records
**Version:** 0.46.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the skip, the test, and the record for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-meter-synthetic-records.md](requirements/req-001-meter-synthetic-records.md) | The meter counts real model responses only |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Compatibility | Earlier records stay valid | The meter prints 38 responses and 3003591 tokens for 0000092 | `token-meter.mjs` on the archived log |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    T[Session transcripts] --> M[token-meter.mjs]
    M --> D[remeasure-draft.mjs]
    D --> B[plan/token-baseline.md]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New skip in `token-meter.mjs` | `token-meter.test.mjs`, `loop-tail.test.mjs`. No fixture sets a model, so each count stays | U1 |
| Version bump to 0.46.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/token-meter.mjs` | 3ca9f89 | U1 |
| `ravintio-north-star/tests/token-meter.test.mjs` | 3ca9f89 | U1 |
| `ravintio-north-star/docs/token-meter.md` | 7eaf2cf | U2 |
| `docs/decisions-index.md` | a220054 | U2 |
| `plan/token-baseline.md` | baf724b | U2 |
| `plan/north-star-report.md` | baf724b | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `token-meter.mjs`, `token-meter.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/decisions-index.md`, `ravintio-north-star/docs/token-meter.md`, `plan/token-baseline.md`, `plan/north-star-report.md` | 2 | It records what U1 prints | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Every synthetic record names the model `<synthetic>` | The count reads high again |

## Open Questions

None.
