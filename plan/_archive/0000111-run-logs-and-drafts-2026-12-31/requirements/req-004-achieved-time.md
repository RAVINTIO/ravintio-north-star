---
title: "Requirement: REQ-004 - achieved-time"
summary: "The report gets an Achieved time only when the loop ends."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - achieved-time

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Source:** US-004
**Priority:** must-have

## User Story

As the human, I see an `Achieved` time only when the loop ends, so that the report stays true.

## Functional Requirements
- `remeasure-draft.mjs` sets the `Achieved` time only when no `planned` or `active` row remains beside its own.
- The PR body names the `achieved` status only in that case.

## Acceptance Criteria

- [ ] AC-1: Open rows
  - Given a roadmap with another `planned` or `active` row
  - When the script writes its records
  - Then the `Achieved` line and the status claim do not change
- [ ] AC-2: Loop end
  - Given a roadmap with no other open row
  - When the script writes its records
  - Then the `Achieved` line holds the current time

## Dependencies

- None.
