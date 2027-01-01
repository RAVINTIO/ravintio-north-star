# Execution Plan - live-trial

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000122-live-trial
**Version:** 0.65.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-first-row.md](requirements/req-001-first-row.md) | The loop starts, pushes, and raises a PR in a new repo. |
| [req-002-trial-kit.md](requirements/req-002-trial-kit.md) | One command sets up a sample repo with a local stand-in for GitHub. |
| [req-003-trial-verdict.md](requirements/req-003-trial-verdict.md) | One script judges a finished trial and writes a record. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| First-run fixes | `run-scripts.test.mjs`, `ship-draft.test.mjs` | U1 |
| New scripts | new `live-trial.test.mjs` | U2 |
| README | `live-trial.test.mjs` | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/run-start.mjs` | f388b26 | U1 |
| `hooks/pre-push` | 15113a4 | U1 |
| `scripts/ship-draft.mjs` | 0a1dc33 | U1 |
| `scripts/trial.mjs` | new | U2 |
| `scripts/trial-gh.mjs` | new | U2 |
| `docs/architecture-overview.md` | f388b26 | U3 |
| `docs/decisions-index.md` | f388b26 | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `run-start.mjs`, `pre-push`, `ship-draft.mjs`, `live-trial.test.mjs` | 1 | none | none |
| U2 | none | `trial.mjs`, `trial-gh.mjs` | 1 | none | none |
| U3 | U2 | `README.md`, `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0092-live-trial-kit.md` | 2 | It names the commands of U2 | none |
