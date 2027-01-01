---
title: "Requirement: REQ-001 - proven-goal"
summary: "The loop sets achieved only after each outcome check passes."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - proven-goal

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000118-goal-contract
**Version:** 0.61.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I name outcomes with checks, so that `achieved` means the goal holds.

## Functional Requirements
- `goal-check.mjs run` runs each check and prints its result.
- `goal-check.mjs achieve` sets the status only when no check fails.
- An outcome with the check `human` prints as unproven.

## Acceptance Criteria

- [ ] AC-1: All pass
  - Given outcomes whose checks exit 0
  - When `goal-check.mjs achieve` runs
  - Then the status reads `achieved` and the script exits 0
- [ ] AC-2: One fails
  - Given one check that exits 1
  - When `goal-check.mjs achieve` runs
  - Then the status stays `active` and the output names the outcome
- [ ] AC-3: Unproven
  - Given an outcome with the check `human`
  - When `goal-check.mjs run` runs
  - Then the output lists it as unproven and the script exits 3

## Dependencies

- None.
