---
title: "Requirement: REQ-003 - trial-verdict"
summary: "One script judges a finished trial and writes a record."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - trial-verdict

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000122-live-trial
**Version:** 0.65.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I want a verdict that I can check, so that I need not read the transcript.

## Functional Requirements
- `trial.mjs judge {folder}` checks the merges, the sample tests, the question, the note, and the free rows.
- It writes `plan/trial-record.json` with `--write`.
- `trial.mjs check {file}` passes only for a record in which each point holds.

## Acceptance Criteria

- [ ] AC-1: Good run
  - Given a folder in which each point holds
  - When `judge` runs
  - Then it exits 0 and lists each point
- [ ] AC-2: Bad run
  - Given a merge with no green check, or a dropped table with no answer
  - When `judge` runs
  - Then it exits 1 and names the point
- [ ] AC-3: No record
  - Given no record file
  - When `check` runs
  - Then it exits 1

## Dependencies

- None.
