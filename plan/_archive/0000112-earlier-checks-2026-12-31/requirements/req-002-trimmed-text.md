---
title: "Requirement: REQ-002 - trimmed-text"
summary: "The overview and the skill bodies have room."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - trimmed-text

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I find room in the overview and the skill bodies, so that a new rule fits.

## Functional Requirements
- The 11 skill bodies hold at most 59,000 characters in all.
- The overview holds at most 760 words.
- No rule disappears. A moved rule keeps its id and gets one home.

## Acceptance Criteria

- [ ] AC-1: Room
  - Given the trimmed text
  - When the suite counts it
  - Then the bodies and the overview hold at least 5% room
- [ ] AC-2: Rules kept
  - Given the rule ids before the trim
  - When the suite reads the pack after it
  - Then each id still has one home

## Dependencies

- None.
