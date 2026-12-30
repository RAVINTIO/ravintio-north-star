---
title: "Requirement: REQ-002 - goal-queue"
summary: "The loop starts the next queued goal without the human."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - goal-queue

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000103-build-faster
**Version:** 0.51.0
**Source:** US-002
**Priority:** must-have

## User Story

As the human, I queue goals, so that the loop never waits for the next one.

## Functional Requirements
- `goal-next.mjs` moves the first entry of `## Next goals` to the end of `## Goal`.
- The loop end runs it before it writes a report.

## Acceptance Criteria

- [ ] AC-1: Queued goal
  - Given a north star with two queued goals
  - When the script runs
  - Then the first one joins the goal, the second stays, and the status reads active
- [ ] AC-2: Empty queue
  - Given a north star with no queued goal
  - When the script runs
  - Then it exits 3 and changes no file

## Dependencies

- None.
