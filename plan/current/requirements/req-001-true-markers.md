---
title: "Requirement: REQ-001 - true-markers"
summary: "Each marker line holds the real time of a real check."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - true-markers

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I read marker times that the builder logged after a real test, so that I can trust the run log.

## Functional Requirements
- `build-log-mark.mjs GREEN {unit} -- {command}` runs the command and logs the line only on exit code 0.
- `RED {unit} -- {command}` logs the line only when the command fails. The command is optional for `RED`.
- A lock guards each log write, so parallel subagents log their own markers.
- A docs unit needs a `GREEN` line and no `RED` line.

## Acceptance Criteria

- [ ] AC-1: Tested GREEN
  - Given a unit whose check fails, or a call with no check
  - When the builder logs `GREEN`
  - Then the script refuses and the log stays the same
- [ ] AC-2: Parallel writers
  - Given 8 writers that log at the same time
  - When each one finishes
  - Then the log holds all 8 lines
- [ ] AC-3: Docs unit
  - Given a docs unit with a `GREEN` line and no `RED` line
  - When the lead logs `Done` and runs the log check
  - Then both pass

## Dependencies

- None.
