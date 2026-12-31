---
title: "Scope - run-logs-and-drafts"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - run-logs-and-drafts

**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0

## In Scope

- Markers that the builder logs, with a check that the script runs.
- A refusal of typed times in log lines.
- Current facts or marked gaps in the P0, P1, and P3 drafts.
- The `Achieved` time at the loop end only.
- Front matter in the PR body of `ship-draft.mjs`.
- The pack version in `component.yml`.

## Out of Scope

- Any change to an archived log or report.
- A new marker line form.

## Deferred

- Nothing deferred.
