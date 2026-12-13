---
title: "Scope - p0-fresh-facts"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - p0-fresh-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000094-p0-fresh-facts
**Version:** 0.44.0

## In Scope

- A `remeasures` reader in `run-facts.mjs`.
- The re-measure swaps in `p0-draft.mjs`, for every phase it drafts.
- Tests in `p0-draft.test.mjs`, and one line in `docs/architecture-overview.md`.
- ADR-0074 records the choices.

## Out of Scope

- Free prose that counts runs, such as "All seven began after `/clear`".
- The re-measure runs, which rows 44 and 45 run.

## Deferred

Nothing deferred.
