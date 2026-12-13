# Execution Plan - loop-tail-cut

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000093-loop-tail-cut
**Version:** 0.43.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the script, the test, and the loop-end step for REQ-001 and REQ-002 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-remeasure-draft.md](requirements/req-001-remeasure-draft.md) | One command writes the re-measure records from the meter output |
| [req-002-loop-end-step.md](requirements/req-002-loop-end-step.md) | The loop end runs the re-measure draft after a re-measure row |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Safety | A refusal writes no file | Exit 2 and every file unchanged | `remeasure-draft.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    D[remeasure-draft.mjs] -->|--json| M[token-meter.mjs]
    D --> B[plan/token-baseline.md]
    D --> R[plan/north-star-report.md]
    D --> P[PR body file]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New script `remeasure-draft.mjs` | none found | U1 |
| Output change in `north-star-files.md` | none found | U1 |
| Output change in `ravintio-north-star/docs/token-meter.md` and `docs/architecture-overview.md` | none found | U2 |
| New test file `remeasure-draft.test.mjs` | The suite glob `ravintio-north-star/tests/*.test.mjs` in `product.yml` picks it up | U1 |
| Version bump to 0.43.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/remeasure-draft.mjs` | new | U1 |
| `ravintio-north-star/tests/remeasure-draft.test.mjs` | new | U1 |
| `ravintio-north-star/skills/ravintio-north-star/references/north-star-files.md` | 5263825 | U1 |
| `ravintio-north-star/docs/token-meter.md` | 4b8a416 | U2 |
| `docs/architecture-overview.md` | 35a71dd | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the script, the test, `north-star-files.md`, and its `.claude` copy | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md`, `ravintio-north-star/docs/token-meter.md` | 2 | It describes what U1 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The baseline and re-measure tables keep their current shape | The script refuses, and the agent writes the record by hand |

## Open Questions

None.
