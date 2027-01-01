---
title: "Requirement: REQ-001 - steering-notes"
summary: "The human writes a note at any time, and the agent acts on it at the next phase."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - steering-notes

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000121-steering-and-digest
**Version:** 0.64.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I want to leave a note in my own words, so that I can steer without a stop.

## Functional Requirements
- `plan/steer.md` holds the notes. `steer.mjs` lists, adds, and closes them.
- The phase script, the row picker, and resume detection each print the open notes.
- `goal-check.mjs achieve` refuses while a note is open.

## Acceptance Criteria

- [ ] AC-1: Any form
  - Given loose lines or bullets in `plan/steer.md`
  - When `steer.mjs list` runs
  - Then it prints each note once, with an id
- [ ] AC-2: Next phase
  - Given an open note
  - When `build-log-phase.mjs next` runs
  - Then it prints the note and names the steps
- [ ] AC-3: Close
  - Given an open note
  - When `steer.mjs done` runs
  - Then the note moves under Done with what the agent did

## Dependencies

- None.
