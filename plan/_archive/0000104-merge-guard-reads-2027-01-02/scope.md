---
title: "Scope - merge-guard-reads"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - merge-guard-reads

**Feature:** 0000104-merge-guard-reads
**Version:** 0.67.0

## In Scope

- A plain GitHub read passes the guard, and each merge outside the two shapes stays blocked.
- The texts of the pack name the reads that pass.

## Out of Scope

- Reads with a pipe or a redirect.
- `gh run view` and `gh repo view`.
- A change to the two merge shapes.

## Deferred

- Nothing deferred.
