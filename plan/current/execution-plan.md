# Execution Plan - goal-contract

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000118-goal-contract
**Version:** 0.61.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-proven-goal.md](requirements/req-001-proven-goal.md) | The loop sets achieved only after each outcome check passes. |
| [req-002-traced-rows.md](requirements/req-002-traced-rows.md) | Each open roadmap row names an outcome, and each outcome has a row. |
| [req-003-opening-brief.md](requirements/req-003-opening-brief.md) | The loop opens with one short brief and does not wait. |
| [req-004-draft-and-size-fixes.md](requirements/req-004-draft-and-size-fixes.md) | The drafts keep no stale speed, count, or order, and the size warning covers 5% room. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New script | new `goal-check.test.mjs` | U1 |
| Loop skill and templates | `north-star.test.mjs`, `build-speed.test.mjs`, `review-skills.test.mjs`, `trimmed-text.test.mjs` | U2 |
| Draft scripts | `draft-gaps.test.mjs`, `p0-draft.test.mjs`, `ship-draft.test.mjs` | U3 |
| Size warning | `size-caps.test.mjs` | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/goal-check.mjs` | new | U1 |
| `skills/ravintio-north-star/SKILL.md` | a35f3e1 | U2 |
| `templates/roadmap.template.md` | 068f57d | U2 |
| `templates/north-star.template.md` | 068f57d | U2 |
| `scripts/p0-draft.mjs` | 3763504 | U3 |
| `scripts/ship-draft.mjs` | 3763504 | U3 |
| `scripts/size-caps.mjs` | 818103f | U3 |
| `docs/architecture-overview.md` | a35f3e1 | U4 |
| `docs/decisions-index.md` | a35f3e1 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `goal-check.mjs`, `goal-check.test.mjs` | 1 | none | none |
| U3 | none | `p0-draft.mjs`, `ship-draft.mjs`, `size-caps.mjs`, their tests | 1 | none | none |
| U2 | U1 | the loop skill, its references, two templates | 2 | none | none |
| U4 | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0088-goal-contract.md` | 2 | none | none |
