---
title: "Scope - unattended-trial"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - unattended-trial

**Feature:** 0000123-unattended-trial
**Version:** 0.66.0

## In Scope

- A commit of a phase artifact waits until its phase is open.
- The review goes on while it makes progress.
- `achieve` sets the last row to `shipped`, so `main` shows it.
- No style rule blocks the goal text of the human.
- A run with product code needs a CI job beside the pack workflow.

## Out of Scope

- A change to `merge-guard`.
- A trial against real GitHub.
- A trial kit for other languages.

## Deferred

- Nothing deferred.
