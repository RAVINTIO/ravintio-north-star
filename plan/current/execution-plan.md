# Execution Plan - earlier-checks

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-cap-room.md](requirements/req-001-cap-room.md) | The agent sees the room under each size cap before an edit. |
| [req-002-trimmed-text.md](requirements/req-002-trimmed-text.md) | The overview and the skill bodies have room. |
| [req-003-planned-docs.md](requirements/req-003-planned-docs.md) | A plan lists each living doc that the change needs. |
| [req-004-prose-command.md](requirements/req-004-prose-command.md) | The implement skill names the prose command. |
| [req-005-token-sources.md](requirements/req-005-token-sources.md) | The meter ranks what fills the context. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Size caps | new `size-caps.test.mjs`, `body-trim.test.mjs`, `context-cut.test.mjs`, `run-scripts.test.mjs` | U1 |
| Skill text | `skill-text-move.test.mjs`, `light-run.test.mjs`, `ship-order.test.mjs`, `review-skills.test.mjs` | U2 |
| Plan check | new `planned-docs.test.mjs`, `checks.test.mjs` | U3 |
| Implement skill text | `size-caps.test.mjs` | U4 |
| Meter | new `token-sources.test.mjs`, `token-meter.test.mjs` | U5 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/size-caps.mjs` | new | U1 |
| `scripts/run-start.mjs` | d2ee79b | U1 |
| `skills/ravintio-ship/SKILL.md` | 073cff8 | U2 |
| `skills/ravintio-validate-and-accept/SKILL.md` | afd9813 | U2 |
| `scripts/consistency-check.mjs` | 3763504 | U3 |
| `skills/ravintio-implement/SKILL.md` | 3763504 | U4 |
| `scripts/token-meter.mjs` | 07c0cdc | U5 |
| `docs/architecture-overview.md` | 3763504 | U2 |
| `docs/decisions-index.md` | 3763504 | U6 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `size-caps.mjs`, `run-start.mjs`, the size tests | 1 | none | none |
| U2 | none | each skill body apart from implement, the skill references, `docs/architecture-overview.md` | 1 | none | none |
| U3 | none | `consistency-check.mjs`, `planned-docs.test.mjs` | 1 | none | none |
| U5 | none | `token-meter.mjs`, `token-sources.test.mjs` | 1 | none | none |
| U4 | U1 | `ravintio-implement/SKILL.md` | 2 | none | none |
| U6 | U1 | `docs/decisions-index.md` | 2 | none | none |
