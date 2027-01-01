---
title: "Requirement: REQ-004 - resume-path"
summary: "A waiting row keeps its work on its branch and resumes after the answer."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - resume-path

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000119-decision-queue
**Version:** 0.62.0
**Source:** US-004
**Priority:** must-have

## User Story

As the agent, I continue a waiting row where it stopped, so that the row keeps all its work.

## Functional Requirements
- `decision-queue.mjs base` prints the commit from which the next branch starts, so the merge records travel along.
- `decision-queue.mjs resume` sets the row to `active` only after each answer is in place.
- The stop rules name the scope of each stop and the steps to queue one.

## Acceptance Criteria

- [ ] AC-1: Walk
  - Given a real git repo with a blocked branch
  - When the steps run to the resume
  - Then the new branch holds the merge records, and the old branch holds the work
- [ ] AC-2: Early resume
  - Given an open question
  - When `resume` runs
  - Then it exits 2 and the row stays `waiting`

## Dependencies

- None.
