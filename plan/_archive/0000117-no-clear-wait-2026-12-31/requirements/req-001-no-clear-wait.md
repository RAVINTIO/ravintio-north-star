---
title: "Requirement: REQ-001 - no-clear-wait"
summary: "The loop starts a re-measure row without a stop for /clear."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - no-clear-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000117-no-clear-wait
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I leave the loop alone, so that a re-measure row starts without a step from me.

## Functional Requirements
- Step 3 of the `ravintio-north-star` skill forbids a stop for `/clear`.
- `token-meter.md` asks each re-measure to note how its session began.

## Acceptance Criteria
- [ ] AC-1: The loop rule
  - Given Step 3 of the loop skill
  - When the next row is a re-measure
  - Then the rule starts it in the same session and forbids a stop for `/clear`
- [ ] AC-2: The meter rule
  - Given `token-meter.md`
  - When a reader looks for the start rule
  - Then it asks for a note on the session start and names the figures that compare
- [ ] AC-3: The suite
  - Given the branch
  - When the agent runs the full suite
  - Then it passes

## Dependencies
- None.
