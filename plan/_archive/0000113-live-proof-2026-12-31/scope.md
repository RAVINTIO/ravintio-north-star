---
title: "Scope - live-proof"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - live-proof

**Feature:** 0000113-live-proof
**Version:** 0.56.0

## In Scope

- A test that runs `setup.ps1 --update` and the doctor.
- A nightly workflow for this repo.
- The lead time of rows 52 to 54 in the report.

## Out of Scope

- A move of any PR job to the nightly lane.
- A change to the live `merge-guard` hook.

## Deferred

- The real nightly runs need the merge. The next bundle records them.
