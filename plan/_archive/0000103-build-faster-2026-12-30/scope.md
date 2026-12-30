---
title: "Scope - build-faster"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - build-faster

**Feature:** 0000103-build-faster
**Version:** 0.51.0

## In Scope

- Bundle rows, subagents on one branch, and CI lanes.
- The goal queue and the lead-time script.
- Fewer records in a light run, and batched markers as a note.

## Out of Scope

- Any change to `merge-guard`.
- Any change to the CI of another repo.

## Deferred

- The read-only pass in `merge-guard`: backlog 0000104.
