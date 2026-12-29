# Execution Plan - ignore-harness-copies

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000102-ignore-harness-copies
**Version:** 0.50.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-ignore-harness-copies.md](requirements/req-001-ignore-harness-copies.md) | Git ignores every harness copy, and still tracks `.claudeignore`. |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Reliability | No tracked file matches an ignore rule | `git ls-files -ci --exclude-standard` prints nothing | CI and P4 |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no product data.

## Component Interactions

```mermaid
flowchart LR
    P[ravintio-north-star/] --> S[Setup]
    S --> H[Harness copies]
    I[.gitignore] -->|keeps out of git| H
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Ignore lists | `housekeeping.test.mjs`, `consumer-suite.test.mjs` | U1 |
| Version bump to 0.50.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `.gitignore` | 15113a4 | U1 |
| `ravintio-north-star/.gitignore` | 15113a4 | U1 |
| `ravintio-north-star/tests/housekeeping.test.mjs` | 17f51bf | U1 |
| `ravintio-north-star/pipeline-reference.md` | f327f65 | U2 |
| `docs/decisions-index.md` | a0d4e9a | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `.gitignore`, `ravintio-north-star/.gitignore`, `housekeeping.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `pipeline-reference.md`, `docs/decisions-index.md` | 2 | It describes what U1 does | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | No repo file under a listed path needs git | Git leaves a new file out of a commit |

## Open Questions

None.
