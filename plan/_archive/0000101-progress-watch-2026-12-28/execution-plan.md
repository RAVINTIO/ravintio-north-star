# Execution Plan - progress-watch

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000101-progress-watch
**Version:** 0.49.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-progress-watch.md](requirements/req-001-progress-watch.md) | A script reports each progress event of a feature once, and the orchestrator relays it. |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Reliability | A short API failure does not end the watch | 9 failed polls in a row pass | `progress-watch.test.mjs` |

## API Summary

Not applicable. The feature adds no API. It reads the pulls and check-runs endpoints.

## Data Model Summary

Not applicable. The feature stores no product data.

## Component Interactions

```mermaid
flowchart LR
    L[Build log] --> W[progress-watch.mjs]
    G[GitHub API] --> W
    W --> S[State file]
    W --> O[Orchestrator]
    O --> H[Human]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New script | a new `progress-watch.test.mjs` | U1 |
| Dispatch reference text | `skill-text-move.test.mjs`, `review-skills.test.mjs` | U2 |
| Version bump to 0.49.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/progress-watch.mjs` | new | U1 |
| `ravintio-north-star/tests/progress-watch.test.mjs` | new | U1 |
| `ravintio-north-star/component.yml` | b15e09f | U2 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-subagent-dispatch.md` | 5263825 | U2 |
| `docs/architecture-overview.md` | f327f65 | U2 |
| `docs/decisions-index.md` | f327f65 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `progress-watch.mjs`, `progress-watch.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `component.yml`, `orchestrator-subagent-dispatch.md`, `docs/architecture-overview.md`, `docs/decisions-index.md` | 2 | It describes what U1 does | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The feature branch is `feat/{feature-id}`, or the caller names it with `--branch` | The script reports phases only |

## Open Questions

None.
