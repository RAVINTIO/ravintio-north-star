---
title: "Requirement: REQ-002 - review-rounds"
summary: "The review goes on while it makes progress."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - review-rounds

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want small findings settled without me, so that I decide only what matters.

## Functional Requirements
- The rounds go on while each round closes a finding.
- The row stops when one finding is open after three fixes.

## Acceptance Criteria

- [ ] AC-1: Progress
  - Given a low finding after round 3
  - When the agent reads the rule
  - Then it fixes the finding and asks for the next round
- [ ] AC-2: No progress
  - Given a finding that three fixes did not close
  - When the agent reads the rule
  - Then it takes the row stop

## Dependencies

- None.
