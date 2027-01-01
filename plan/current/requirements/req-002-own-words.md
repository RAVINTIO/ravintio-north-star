---
title: "Requirement: REQ-002 - own-words"
summary: "The words of the human never fail a check."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - own-words

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000121-steering-and-digest
**Version:** 0.64.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want to write as I like, so that a style rule never blocks my note.

## Functional Requirements
- `prose-check.mjs` leaves out `plan/steer.md` and `plan/decisions.md`.
- `decision-queue.mjs ask` checks the text of the agent in their place.

## Acceptance Criteria

- [ ] AC-1: Free text
  - Given a passive phrase from the human in each file
  - When `prose-check.mjs check` runs
  - Then it exits 0
- [ ] AC-2: Agent text
  - Given a passive phrase in a question
  - When `decision-queue.mjs ask` runs
  - Then it exits 2 and changes no file

## Dependencies

- None.
