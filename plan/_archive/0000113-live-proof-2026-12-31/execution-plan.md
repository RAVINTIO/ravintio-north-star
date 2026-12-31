# Execution Plan - live-proof

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000113-live-proof
**Version:** 0.56.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-setup-ps1-update.md](requirements/req-001-setup-ps1-update.md) | A test runs `setup.ps1 --update` for real. |
| [req-002-nightly-lane.md](requirements/req-002-nightly-lane.md) | This repo runs a nightly workflow with a provable failure path. |
| [req-003-lead-time-record.md](requirements/req-003-lead-time-record.md) | The report holds the lead time of rows 52 to 54. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Setup run | new `setup-ps1-update.test.mjs` | U1 |
| Nightly workflow | new `nightly-lane.test.mjs` | U2 |
| Report and overview | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `tests/setup-ps1-update.test.mjs` | new | U1 |
| `tests/nightly-lane.test.mjs` | new | U2 |
| `.github/workflows/nightly.yml` | new | U2 |
| `plan/north-star-report.md` | 073cff8 | U3 |
| `docs/architecture-overview.md` | 818103f | U3 |
| `docs/decisions-index.md` | 818103f | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `setup-ps1-update.test.mjs` | 1 | none | none |
| U2 | none | `nightly.yml`, `nightly-lane.test.mjs` | 1 | none | none |
| U3 | none | `plan/north-star-report.md`, `docs/architecture-overview.md`, `docs/decisions-index.md` | 1 | none | none |
