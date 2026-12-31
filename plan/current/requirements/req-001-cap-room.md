---
title: "Requirement: REQ-001 - cap-room"
summary: "The agent sees the room under each size cap before an edit."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - cap-room

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I see the room under each size cap before I edit, so that no edit passes a cap.

## Functional Requirements
- `size-caps.mjs` prints the size, the cap, and the room of each capped text.
- `run-start.mjs` prints each cap with less than 5% room.
- The size tests read their caps from this one script.

## Acceptance Criteria

- [ ] AC-1: Room list
  - Given the pack and its doc manifests
  - When `size-caps.mjs` runs
  - Then each capped text has a line with its room
- [ ] AC-2: Low room
  - Given a text with less than 5% room
  - When a run starts
  - Then the start prints a `Size:` line for that text
- [ ] AC-3: Over a cap
  - Given a text over its cap
  - When `size-caps.mjs` runs
  - Then it exits 1 and names the text

## Dependencies

- None.
