---
title: "Requirement: REQ-003 - lead-time-record"
summary: "The report holds the lead time of rows 52 to 54."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - lead-time-record

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000113-live-proof
**Version:** 0.56.0
**Source:** US-003
**Priority:** must-have

## User Story

As the human, I read the lead time of rows 52 to 54, so that I know how fast the bundles ship.

## Functional Requirements
- `plan/north-star-report.md` holds the `lead-time.mjs` figures of rows 51 to 54, read after each merge.

## Acceptance Criteria

- [ ] AC-1: Record
  - Given the archives of rows 52 to 54
  - When `lead-time.mjs --since 2026-12-31` runs
  - Then the report holds the same row for each run

## Dependencies

- None.
