# Execution Plan - unattended-trial

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-phase-commits.md](requirements/req-001-phase-commits.md) | A commit of a phase artifact waits until its phase is open. |
| [req-002-review-rounds.md](requirements/req-002-review-rounds.md) | The review goes on while it makes progress. |
| [req-003-closed-rows.md](requirements/req-003-closed-rows.md) | The last row reads `shipped` on `main` when the goal is achieved. |
| [req-004-human-goal.md](requirements/req-004-human-goal.md) | No style rule blocks the goal text of the human. |
| [req-005-product-ci.md](requirements/req-005-product-ci.md) | A run with product code needs a CI job beside the pack workflow. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Commit check | `run-scripts.test.mjs`, new `trial-fixes.test.mjs` | U1 |
| Achieved rows | `goal-check.test.mjs`, `post-squash.test.mjs` | U2 |
| Archive gate | `run-scripts.test.mjs`, `risk-and-recovery.test.mjs` | U3 |
| Rule texts | `risk-and-recovery.test.mjs` | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `hooks/pre-commit` | 15113a4 | U1 |
| `scripts/phase-commit-check.mjs` | new | U1 |
| `scripts/prose-check.mjs` | f388b26 | U1 |
| `hooks/enforcement/prose-on-write.mjs` | f388b26 | U1 |
| `scripts/goal-check.mjs` | f388b26 | U2 |
| `scripts/post-squash.mjs` | d2ee79b | U2 |
| `scripts/product-ci.mjs` | new | U3 |
| `scripts/run-archive.mjs` | f7ff5b8 | U3 |
| `scripts/workflow-metrics.mjs` | 15113a4 | U3 |
| `docs/architecture-overview.md` | cb696e3 | U4 |
| `docs/decisions-index.md` | cb696e3 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `pre-commit`, `phase-commit-check.mjs`, `prose-check.mjs`, `prose-on-write.mjs` | 1 | none | none |
| U2 | none | `goal-check.mjs`, `post-squash.mjs` | 1 | none | none |
| U3 | none | `product-ci.mjs`, `run-archive.mjs`, `workflow-metrics.mjs` | 1 | none | none |
| U4 | U1, U2, U3 | the references, `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0093-trial-fixes.md`, `plan/trials/` | 2 | the texts describe the scripts of U1 to U3 | none |
