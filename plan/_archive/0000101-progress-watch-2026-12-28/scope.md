---
title: "Scope - progress-watch"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - progress-watch

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000101-progress-watch
**Version:** 0.49.0

## In Scope

- `progress-watch.mjs` prints one line per progress event of one feature branch.
- A state file keeps what the script reported, so a restart repeats nothing.
- The dispatch reference tells the orchestrator to start the watch and relay each line.

## Out of Scope

- A watch on an inline run.
- A read of the failing test names inside the script.

## Deferred

Nothing deferred.
