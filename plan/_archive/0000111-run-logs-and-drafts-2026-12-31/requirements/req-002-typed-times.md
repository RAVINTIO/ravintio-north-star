---
title: "Requirement: REQ-002 - typed-times"
summary: "A log line takes its time from the clock only."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - typed-times

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Source:** US-002
**Priority:** must-have

## User Story

As the human, I read log lines with times from the clock only, so that no typed time misleads me.

## Functional Requirements
- `build-log-phase.mjs line` refuses a text that holds a date with a time, or a clock time such as `06:32`.
- The marker script and the block notes follow the same rule.

## Acceptance Criteria

- [ ] AC-1: Typed time
  - Given a text that holds a clock time or an ISO-8601 time
  - When the agent logs it
  - Then the script exits 2 and the log stays the same
- [ ] AC-2: Other numbers
  - Given a text with a version, a date, a `file:line` cite, or a ratio
  - When the agent logs it
  - Then the script adds the line

## Dependencies

- None.
