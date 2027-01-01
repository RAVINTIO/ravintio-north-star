---
title: "Requirement: REQ-002 - traced-rows"
summary: "Each open roadmap row names an outcome, and each outcome has a row."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - traced-rows

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000118-goal-contract
**Version:** 0.61.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I see which outcome each row serves, so that no work lacks a purpose.

## Functional Requirements
- `goal-check.mjs lint` names each open row with no outcome.
- It names each outcome with no row, no check, or a check that proves nothing.

## Acceptance Criteria

- [ ] AC-1: Row with no outcome
  - Given a planned row that names no outcome
  - When `goal-check.mjs lint` runs
  - Then it exits 1 and names the row
- [ ] AC-2: Weak check
  - Given an outcome whose check is `true`
  - When `goal-check.mjs lint` runs
  - Then it exits 1 and names the outcome
- [ ] AC-3: Clean
  - Given rows and outcomes that match
  - When `goal-check.mjs lint` runs
  - Then it prints `clean` and exits 0

## Dependencies

- None.
