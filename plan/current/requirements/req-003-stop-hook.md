---
title: "Requirement: REQ-003 - stop-hook"
summary: "The stop hook sends the agent on when a blocked row leaves another row free."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - stop-hook

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000119-decision-queue
**Version:** 0.62.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I want the harness to enforce this, so that it does not rest on memory.

## Functional Requirements
- A `Blocked:` line of a phase gets one block while another planned row is free.
- A `Supervise: Blocked:` line, a credential stop, and a second try pass.

## Acceptance Criteria

- [ ] AC-1: Nudge
  - Given a `P3 Validate: Blocked:` reply and a free planned row
  - When the hook runs
  - Then it blocks and names the free row
- [ ] AC-2: Loop stop
  - Given a `Supervise: Blocked:` reply, or a credential stop
  - When the hook runs
  - Then it lets the stop through
- [ ] AC-3: No free row
  - Given a blocked row and no free one
  - When the hook runs
  - Then it lets the stop through

## Dependencies

- None.
