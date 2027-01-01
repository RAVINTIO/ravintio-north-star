---
title: "Requirement: REQ-004 - human-goal"
summary: "No style rule blocks the goal text of the human."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - human-goal

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Source:** US-004
**Priority:** must-have

## User Story

As an engineer, I want to write my goal in my own words, so that the pack never argues about style.

## Functional Requirements
- `prose-check.mjs` and `prose-on-write.mjs` skip `plan/north-star.md`.

## Acceptance Criteria

- [ ] AC-1: Goal text
  - Given a passive phrase in `plan/north-star.md`
  - When the human commits it
  - Then the commit passes

## Dependencies

- None.
