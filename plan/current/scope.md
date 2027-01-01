---
title: "Scope - risk-and-recovery"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - risk-and-recovery

**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0

## In Scope

- A script rates each diff by what it touches and names the reasons.
- A high-risk diff needs a clear review from a fresh context before the merge.
- The loop checks main after each merge and raises a revert when the merge broke it.

## Out of Scope

- A rollback of a deployed service or of data.
- A change to `merge-guard`.

## Deferred

- Nothing deferred.
