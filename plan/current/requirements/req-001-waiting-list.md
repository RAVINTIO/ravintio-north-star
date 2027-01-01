---
title: "Requirement: REQ-001 - waiting-list"
summary: "A question for the human waits in one list, with options and a recommendation."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - waiting-list

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000119-decision-queue
**Version:** 0.62.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I read each open question in one place, so that I answer them together when it suits me.

## Functional Requirements
- `decision-queue.mjs ask` adds an entry to `plan/decisions.md` and sets the row to `waiting`.
- The human answers in chat or in the file.
- `decision-queue.mjs answer` records the words of the human.

## Acceptance Criteria

- [ ] AC-1: Ask
  - Given a planned row
  - When `decision-queue.mjs ask` runs
  - Then the file holds the question, the options, and the recommendation, and the row reads `waiting`
- [ ] AC-2: Answer
  - Given an entry with no answer
  - When the human writes one in the file, or `answer` records it
  - Then `list` no longer prints the entry
- [ ] AC-3: Refusal
  - Given a call with no options or no recommendation
  - When `ask` runs
  - Then it exits 2 and changes no file

## Dependencies

- None.
