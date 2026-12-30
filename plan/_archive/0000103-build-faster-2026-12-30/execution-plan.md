# Execution Plan - build-faster

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000103-build-faster
**Version:** 0.51.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-bundles.md](requirements/req-001-bundles.md) | A roadmap row holds a bundle, and one branch, PR, and record set serve all of it. |
| [req-002-goal-queue.md](requirements/req-002-goal-queue.md) | The loop starts the next queued goal without the human. |
| [req-003-lead-time.md](requirements/req-003-lead-time.md) | A script prints the hours from start to merge. |
| [req-004-lean-records.md](requirements/req-004-lean-records.md) | A light run writes fewer records, and a record fault never stops it. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Bundle rules | `north-star.test.mjs`, `light-run.test.mjs` | U1 |
| Goal queue script | new `build-speed.test.mjs` | U2 |
| Lead-time script | new `build-speed.test.mjs` | U3 |
| Lean records | `checks.test.mjs`, `build-log-check.test.mjs` | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `skills/ravintio-north-star/SKILL.md` | b15e09f | U1 |
| `orchestrator-light-discovery.md` | 35a71dd | U1 |
| `orchestrator-exception-stops.md` | 15113a4 | U4 |
| `agent-dispatch-standards.md` | 15113a4 | U1 |
| `testing-standards.md` | 17f51bf | U1 |
| `build-log-check.mjs` | 17f51bf | U4 |
| `consistency-check.mjs` | ef0d1a5 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `SKILL.md`, `north-star-roadmap.md`, `agent-dispatch-standards.md`, `testing-standards.md` | 1 | | none |
| U2 | none | `goal-next.mjs`, `north-star.template.md` | 1 | | none |
| U3 | none | `lead-time.mjs` | 1 | | none |
| U4 | none | `build-log-check.mjs`, `consistency-check.mjs`, `orchestrator-light-discovery.md`, `orchestrator-exception-stops.md` | 1 | | none |
| U5 (living docs) | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md` | 2 | It describes the finished units | none |
