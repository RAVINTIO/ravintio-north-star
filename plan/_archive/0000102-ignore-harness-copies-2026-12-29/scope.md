---
title: "Scope - ignore-harness-copies"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - ignore-harness-copies

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000102-ignore-harness-copies
**Version:** 0.50.0

## In Scope

- The harness list in the repo and pack `.gitignore`.
- A test of the list.
- The commit table in `pipeline-reference.md`.

## Out of Scope

- Any change to `.claudeignore`.
- Any harness line that setup adds to an existing `.gitignore`.

## Deferred

Nothing deferred.
