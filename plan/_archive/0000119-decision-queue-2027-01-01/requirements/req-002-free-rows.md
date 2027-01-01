---
title: "Requirement: REQ-002 - free-rows"
summary: "The loop picks the next row that waits for nothing."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - free-rows

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000119-decision-queue
**Version:** 0.62.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want free work to go on, so that one question does not cost a day.

## Functional Requirements
- A row names the rows it needs, as in `needs 0000119`.
- `decision-queue.mjs next` prints an answered row first, then the first free planned row.
- `run-start.mjs` refuses a row whose needs have not shipped.

## Acceptance Criteria

- [ ] AC-1: Free row
  - Given a waiting row, a row that needs it, and a free row
  - When `next` runs
  - Then it prints the free row
- [ ] AC-2: Answered row
  - Given a waiting row with each answer in place
  - When `next` runs
  - Then it prints that row and its branch
- [ ] AC-3: Nothing free
  - Given only a waiting row and a row that needs it
  - When `next` runs
  - Then it exits 3 and names the open questions

## Dependencies

- None.
