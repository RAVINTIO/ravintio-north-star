# Execution Plan - guards-and-queue

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-merge-guard-proposal.md](requirements/req-001-merge-guard-proposal.md) | A tested proposal catches split merge calls. |
| [req-002-goal-move.md](requirements/req-002-goal-move.md) | A goal move keeps code fences and line endings. |
| [req-003-empty-pr-cell.md](requirements/req-003-empty-pr-cell.md) | An empty PR cell gets its post-merge records. |
| [req-004-commit-email.md](requirements/req-004-commit-email.md) | The run start checks the commit email. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Proposal | the test file in the backlog entry, `merge-guard.test.mjs` | U1 |
| Goal move | `build-speed.test.mjs`, `north-star-update.test.mjs` | U2 |
| Post-merge records | `post-squash.test.mjs` | U3 |
| Run start | `run-scripts.test.mjs` | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/north-star-update.mjs` | 073cff8 | U2 |
| `scripts/goal-next.mjs` | 068f57d | U2 |
| `scripts/post-squash.mjs` | 15113a4 | U3 |
| `scripts/run-start.mjs` | afd9813 | U4 |
| `hooks/enforcement/merge-guard.mjs` | 9407f07 | U1 |
| `skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md` | 6cb3b3e | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `plan/backlog/0000104-*/` | 1 | | none |
| U2 | none | `goal-next.mjs`, `north-star-update.mjs`, `build-speed.test.mjs` | 1 | | none |
| U3 | none | `post-squash.mjs`, `post-squash.test.mjs` | 1 | | none |
| U4 | none | `run-start.mjs`, `run-scripts.test.mjs`, `orchestrator-p0-start-actions.md` | 1 | | none |
| U5 (living docs) | U4 | `docs/architecture-overview.md`, `docs/decisions-index.md` | 2 | It describes the finished units | none |
