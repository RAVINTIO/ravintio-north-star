---
title: "Requirement: REQ-003 - closed-rows"
summary: "`achieve` sets the last row to `shipped`, so `main` shows it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - closed-rows

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I want `main` to tell the truth, so that I can read the state in one place.

## Functional Requirements
- `goal-check.mjs achieve` sets each archived active row to `shipped`.
- `post-squash.mjs` accepts such a row and adds the PR link.

## Acceptance Criteria

- [ ] AC-1: Achieved
  - Given an active row with an archive, and checks that pass
  - When `achieve` runs
  - Then the row reads `shipped`
- [ ] AC-2: Not archived
  - Given an active row with no archive
  - When `achieve` runs
  - Then it exits 1 and changes nothing
- [ ] AC-3: Link
  - Given a `shipped` row with no PR
  - When `post-squash.mjs` runs
  - Then the row holds the link

## Dependencies

- None.
