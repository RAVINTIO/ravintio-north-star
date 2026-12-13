---
title: "Requirement: REQ-002 - loop-end-step"
summary: "The loop end runs the re-measure draft after a re-measure row."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - loop-end-step

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000093-loop-tail-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent at the loop end, I find the draft command where I read before the report write, so I run it at once.

## Functional Requirements
- `north-star-files.md` names `remeasure-draft.mjs` for the loop end after a re-measure row.
- The `.claude/skills` copy matches the pack file.

## Acceptance Criteria
- [ ] AC-1: The loop-end step
  - Given `north-star-files.md`
  - When the test reads it
  - Then it names `remeasure-draft.mjs`, and the `.claude` copy matches

## Dependencies
- REQ-001.
