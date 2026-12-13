# Execution Plan - p0-fresh-facts

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000094-p0-fresh-facts
**Version:** 0.44.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the reader, the swaps, and the tests for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-fresh-facts.md](requirements/req-001-fresh-facts.md) | The draft takes the comparison runs and the P0 target from `plan/token-baseline.md` |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Compatibility | A repo with no `plan/token-baseline.md` drafts as before | Every earlier `p0-draft.test.mjs` case passes unchanged | `p0-draft.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    D[p0-draft.mjs] -->|remeasures| F[run-facts.mjs]
    F --> B[plan/token-baseline.md]
    D --> C[plan/current drafts]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change in `p0-draft.mjs` | `p0-draft.test.mjs`, `light-run.test.mjs`. Neither fixture holds `plan/token-baseline.md`, so their drafts stay as they were | U1 |
| New export in `run-facts.mjs` | `run-scripts.test.mjs` imports other readers only | U1 |
| Version bump to 0.44.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/p0-draft.mjs` | afd9813 | U1 |
| `ravintio-north-star/scripts/run-facts.mjs` | 810a886 | U1 |
| `ravintio-north-star/tests/p0-draft.test.mjs` | afd9813 | U1 |
| `docs/architecture-overview.md` | f4a51a9 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `p0-draft.mjs`, `run-facts.mjs`, `p0-draft.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md` | 2 | It describes what U1 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Each re-measure section keeps its `P0` and `Total` rows | The draft keeps the old fact with a `Review:` line |

## Open Questions

None.
