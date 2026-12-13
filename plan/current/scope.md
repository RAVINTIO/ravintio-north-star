---
title: "Scope - loop-tail-cut"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - loop-tail-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000093-loop-tail-cut
**Version:** 0.43.0

## In Scope

- `ravintio-north-star/scripts/remeasure-draft.mjs` and `remeasure-draft.test.mjs`.
- A loop-end step in `north-star-files.md` and its `.claude/skills` copy.
- One line in `ravintio-north-star/docs/token-meter.md`.
- ADR-0073 records the choices.

## Out of Scope

- The stale facts in the P0 draft, which row 43 fixes.
- The re-measure runs, which rows 44 and 45 run.

## Deferred

Nothing deferred.
