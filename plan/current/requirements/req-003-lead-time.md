---
title: "Requirement: REQ-003 - lead-time"
summary: "A script prints the hours from start to merge."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - lead-time

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000103-build-faster
**Version:** 0.51.0
**Source:** US-003
**Priority:** must-have

## User Story

As the human, I see the hours from start to merge, so that I know whether builds get faster.

## Functional Requirements
- `lead-time.mjs` reads the archived build logs and prints one row per run and a total.
- A gap of over 30 minutes between log times counts as idle.

## Acceptance Criteria

- [ ] AC-1: Run row
  - Given an archived log with a merge time
  - When the script runs
  - Then the row holds the lead, active, and idle minutes and the Ship share
- [ ] AC-2: Date filter
  - Given archives from two dates
  - When the script runs with `--since`
  - Then it prints the newer runs only
- [ ] AC-3: Bad input
  - Given a folder with no log
  - When the script runs
  - Then it exits 1 with one line

## Dependencies

- None.
