---
title: "Requirement: REQ-003 - feature-pr-records"
summary: "No PR holds only records."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - feature-pr-records

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-003
**Priority:** must-have

## User Story

As the human, I get no PR that holds only records, so that each PR ships a feature.

## Functional Requirements
- The last bundle carries the report and the `achieved` status in its own PR.
- `post-squash.mjs` for that bundle runs at the start of the next one.
- `resume-detect.mjs` tells a merged row from an active run.

## Acceptance Criteria

- [ ] AC-1: Loop end
  - Given the loop rules
  - When a test reads them
  - Then they raise no PR for records alone
- [ ] AC-2: Merged row
  - Given an `active` row with an archive on disk and no `plan/current/`
  - When resume detection runs
  - Then it prints `roadmap: records pending: {id}`

## Dependencies

- None.
