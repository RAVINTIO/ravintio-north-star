# Execution Plan - run-logs-and-drafts

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-true-markers.md](requirements/req-001-true-markers.md) | Each marker line holds the real time of a real check. |
| [req-002-typed-times.md](requirements/req-002-typed-times.md) | A log line takes its time from the clock only. |
| [req-003-fresh-drafts.md](requirements/req-003-fresh-drafts.md) | A draft holds current facts or a marked gap. |
| [req-004-achieved-time.md](requirements/req-004-achieved-time.md) | The report gets an Achieved time only when the loop ends. |
| [req-005-pack-version.md](requirements/req-005-pack-version.md) | The pack manifest holds the version that ships. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Marker script, log lock, and log check | new `true-markers.test.mjs`, `log-fidelity.test.mjs`, `phase-block.test.mjs`, `archive-log-check.test.mjs` | U1 |
| Skill text | `body-trim.test.mjs`, `context-cut.test.mjs`, `light-run.test.mjs` | U1 |
| Drafts and gaps | `p0-draft.test.mjs`, `run-scripts.test.mjs` | U2 |
| Loop-end records | `remeasure-draft.test.mjs`, `ship-draft.test.mjs` | U3 |
| Pack version | new `pack-version.test.mjs` | U5 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/build-log-mark.mjs` | e04d33b | U1 |
| `scripts/build-log-phase.mjs` | c4f4f59 | U1 |
| `scripts/build-log-check.mjs` | 068f57d | U1 |
| `scripts/p0-draft.mjs` | a220054 | U2 |
| `scripts/run-facts.mjs` | a220054 | U2 |
| `scripts/consistency-check.mjs` | 068f57d | U2 |
| `scripts/run-archive.mjs` | 15113a4 | U2 |
| `scripts/remeasure-draft.mjs` | f4a51a9 | U3 |
| `scripts/ship-draft.mjs` | 810a886 | U3 |
| `standards/agent-dispatch-standards.md` | 068f57d | U1 |
| `standards/workflow-governance-standards.md` | 15113a4 | U1 |
| `templates/build-log.template.md` | 15113a4 | U1 |
| `skills/ravintio-implement/SKILL.md` | e04d33b | U1 |
| `skills/ravintio-orchestrator/references/orchestrator-light-discovery.md` | 073cff8 | U1 |
| `scripts/build-log-write.mjs` | new | U1 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `build-log-write.mjs`, `build-log-mark.mjs`, `build-log-phase.mjs`, `build-log-check.mjs`, `true-markers.test.mjs` | 1 | U2 and U3 log their markers with the new script | none |
| U2 | U1 | `p0-draft.mjs`, `run-facts.mjs`, `consistency-check.mjs`, `run-archive.mjs`, `p0-draft.test.mjs` | 2 | | none |
| U3 | U1 | `remeasure-draft.mjs`, `ship-draft.mjs`, `remeasure-draft.test.mjs`, `ship-draft.test.mjs` | 2 | | none |
| U4 (living docs) | U2, U3 | `docs/architecture-overview.md`, `docs/decisions-index.md` | 3 | It describes the finished units | none |
