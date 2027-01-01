---
title: "Requirement: REQ-003 - healthy-main"
summary: "The loop checks main after each merge and raises a revert when the merge broke it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - healthy-main

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I want a broken `main` to heal by itself, so that I do not wake up to it.

## Functional Requirements
- `main-health.mjs` compares the checks of the merge commit with its parent.
- `revert-merge.mjs` prepares a `hotfix/` branch that takes the code back and keeps the records.
- It refuses a merge that holds a migration.

## Acceptance Criteria

- [ ] AC-1: Broken
  - Given a check that passed on the parent and fails on the merge
  - When `main-health.mjs` runs
  - Then it exits 1 and names the check
- [ ] AC-2: Inherited
  - Given a check that failed on the parent too
  - When `main-health.mjs` runs
  - Then it exits 0 and names the check as inherited
- [ ] AC-3: Revert
  - Given a real git repo with a bad merge
  - When `revert-merge.mjs` runs
  - Then the branch holds the old code and the new records

## Dependencies

- None.
