# Execution Plan - self-applied-speed

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-complete-update.md](requirements/req-001-complete-update.md) | An update brings the goal queue and offers the fast speed. |
| [req-002-ci-lanes.md](requirements/req-002-ci-lanes.md) | A script measures the CI jobs, and a nightly template ships. |
| [req-003-feature-pr-records.md](requirements/req-003-feature-pr-records.md) | No PR holds only records. |
| [req-004-stale-clone.md](requirements/req-004-stale-clone.md) | A session start warns about a stale clone. |
| [req-005-merge-guard-proposal.md](requirements/req-005-merge-guard-proposal.md) | A tested fix waits for the human. |
| [req-006-live-proof.md](requirements/req-006-live-proof.md) | Parallel subagents build this bundle on one branch. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| North star update step | new `north-star-update.test.mjs` | U1 |
| CI lanes script and template | new `ci-lanes.test.mjs`, `build-speed.test.mjs` | U2 |
| Loop rules and resume finding | new `feature-pr-records.test.mjs`, `north-star.test.mjs`, `checks.test.mjs` | U3 |
| Clone check and session hook | new `clone-check.test.mjs` | U4 |
| Proposal | the test file in the backlog entry | U5 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `setup.sh` | b15e09f | U1 |
| `setup.ps1` | b15e09f | U1 |
| `standards/testing-standards.md` | 068f57d | U2 |
| `skills/ravintio-north-star/SKILL.md` | 068f57d | U3 |
| `skills/ravintio-north-star/references/north-star-files.md` | 068f57d | U3 |
| `scripts/resume-detect.mjs` | 15113a4 | U3 |
| `hooks/enforcement/auto-trigger-orchestrator.mjs` | 15113a4 | U4 |
| `hooks/enforcement/merge-guard.mjs` | 9407f07 | U5 |
| `scripts/north-star-update.mjs` | new | U1 |
| `scripts/ci-lanes.mjs` | new | U2 |
| `templates/nightly-workflow.template.yml` | new | U2 |
| `scripts/clone-check.mjs` | new | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `north-star-update.mjs`, `setup.sh`, `setup.ps1`, `north-star-update.test.mjs` | 1 | | none |
| U2 | none | `ci-lanes.mjs`, `nightly-workflow.template.yml`, `testing-standards.md`, `ci-lanes.md`, `ci-lanes.test.mjs` | 1 | | none |
| U3 | none | `SKILL.md`, `north-star-files.md`, `resume-detect.mjs`, `feature-pr-records.test.mjs` | 1 | | none |
| U4 | none | `clone-check.mjs`, `auto-trigger-orchestrator.mjs`, `clone-check.test.mjs` | 1 | | none |
| U5 | none | `plan/backlog/0000104-*/` | 1 | | none |
| U6 (living docs) | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `pipeline-reference.md`, `project-operations.md` | 2 | It describes the finished units | none |
