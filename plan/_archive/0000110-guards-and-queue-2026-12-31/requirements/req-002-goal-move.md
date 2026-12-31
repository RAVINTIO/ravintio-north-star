---
title: "Requirement: REQ-002 - goal-move"
summary: "A goal move keeps code fences and line endings."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - goal-move

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0
**Source:** US-002
**Priority:** must-have

## User Story

As the human, I keep code fences and line endings when a queued goal moves, so that my north star stays intact.

## Functional Requirements
- `goal-next.mjs` reads headings and bullets outside code fences only.
- It keeps the line endings and every byte outside the move.
- It refuses a file whose code fence has no end.

## Acceptance Criteria

- [ ] AC-1: Code fence
  - Given a goal section with a `## ` line in a fence
  - When the script moves a goal
  - Then the `Then:` line lands after the fence
- [ ] AC-2: Line endings
  - Given a file with CRLF line endings
  - When the script moves a goal
  - Then every line still ends in CRLF
- [ ] AC-3: Open fence
  - Given a file whose fence has no end
  - When the script runs
  - Then it exits 2 and changes no file

## Dependencies

- None.
