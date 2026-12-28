# Execution Plan - message-times

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-message-times.md](requirements/req-001-message-times.md) | Every message starts with the local time, and the Stop hook warns on a miss. |
| [req-002-message-rule.md](requirements/req-002-message-rule.md) | The boot template and the hook docs ask for the time on every message |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Reliability | The hook never blocks a turn | Exit 0 on every path | `message-times.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no product data.

## Component Interactions

```mermaid
flowchart LR
    T[Session transcript] --> H[check-reply-prefix.mjs]
    R[Final reply] --> H
    H --> W[Warning to the human]
    H --> L[plan/.prefix-misses.log]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Hook changes | `loop-continue.test.mjs`, and a new `message-times.test.mjs` | U1 |
| Boot template text | `body-trim.test.mjs`, `gates.test.mjs`, `read-ranges.test.mjs` | U2 |
| Version bump to 0.48.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/hooks/enforcement/check-reply-prefix.mjs` | 15113a4 | U1 |
| `ravintio-north-star/hooks/enforcement/loop-continue.mjs` | a33e939 | U1 |
| `ravintio-north-star/hooks/enforcement/check-reply-writing.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/message-times.test.mjs` | new | U1 |
| `ravintio-north-star/templates/standard-boot.md` | e04d33b | U2 |
| `ravintio-north-star/standards/hook-enforcement.md` | a33e939 | U2 |
| `ravintio-north-star/pipeline-reference.md` | 15113a4 | U2 |
| `ravintio-north-star/project-operations.md` | 15113a4 | U2 |
| `docs/decisions-index.md` | 07c0cdc | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `check-reply-prefix.mjs`, `loop-continue.mjs`, `check-reply-writing.mjs`, `message-times.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `standard-boot.md`, `hook-enforcement.md`, `pipeline-reference.md`, `project-operations.md`, `docs/decisions-index.md` | 2 | It describes what U1 does | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The transcript keeps one `assistant` entry per content block, with a `timestamp` | The mid-turn check finds nothing and stays silent |

## Open Questions

None.
