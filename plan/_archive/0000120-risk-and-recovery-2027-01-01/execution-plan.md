# Execution Plan - risk-and-recovery

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-risk-rating.md](requirements/req-001-risk-rating.md) | A script rates each diff by what it touches and names the reasons. |
| [req-002-review-gate.md](requirements/req-002-review-gate.md) | A high-risk diff needs a clear review from a fresh context before the merge. |
| [req-003-healthy-main.md](requirements/req-003-healthy-main.md) | The loop checks main after each merge and raises a revert when the merge broke it. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New scripts | new `risk-and-recovery.test.mjs` | U1 |
| Archive gate | `run-scripts.test.mjs`, `phase-block.test.mjs` | U2 |
| Skills | `post-squash.test.mjs`, `response-cut.test.mjs`, `trimmed-text.test.mjs` | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/risk-rate.mjs` | new | U1 |
| `scripts/main-health.mjs` | new | U1 |
| `scripts/revert-merge.mjs` | new | U1 |
| `scripts/run-archive.mjs` | 3763504 | U2 |
| `templates/independent-review.template.md` | new | U2 |
| `skills/ravintio-north-star/SKILL.md` | ffee033 | U3 |
| `skills/ravintio-validate-and-accept/SKILL.md` | 818103f | U3 |
| `skills/ravintio-orchestrator/references/orchestrator-light-discovery.md` | 818103f | U3 |
| `docs/architecture-overview.md` | ffee033 | U4 |
| `docs/decisions-index.md` | ffee033 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `risk-rate.mjs`, `main-health.mjs`, `revert-merge.mjs`, `risk-and-recovery.test.mjs` | 1 | It sets the commands that each later unit names | none |
| U2 | U1 | `run-archive.mjs`, `independent-review.template.md` | 2 | none | none |
| U3 | U1 | three skill files and two new references | 2 | none | none |
| U4 | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0090-risk-and-recovery.md` | 2 | none | none |
