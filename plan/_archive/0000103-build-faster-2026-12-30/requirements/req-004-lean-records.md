---
title: "Requirement: REQ-004 - lean-records"
summary: "A light run writes fewer records, and a record fault never stops it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - lean-records

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000103-build-faster
**Version:** 0.51.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I get several features from one branch and one PR, so that each one costs less process.

## Functional Requirements
- A light run needs no story map, risk register, or glossary.
- `build-log-check.mjs` reports batched markers as a note.
- A record-keeping fault is not an exception stop.

## Acceptance Criteria

- [ ] AC-1: Light plan
  - Given a light design with requirements and no story map
  - When the consistency check runs
  - Then it reports no story map finding
- [ ] AC-2: Full plan
  - Given a full design with requirements and no story map
  - When the consistency check runs
  - Then it still reports the missing file
- [ ] AC-3: Batched markers
  - Given a log where three units share one time
  - When the log check runs
  - Then it prints a note that names the units and exits 0

## Dependencies

- None.
