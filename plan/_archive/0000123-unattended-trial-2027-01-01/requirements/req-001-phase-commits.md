---
title: "Requirement: REQ-001 - phase-commits"
summary: "A commit of a phase artifact waits until its phase is open."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - phase-commits

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I want finished work to merge, so that no rule on records wakes me up.

## Functional Requirements
- The `pre-commit` hook refuses a report of P1, P3, or P4 while the build log has no block for that phase.
- The message names the command that opens the phase.

## Acceptance Criteria

- [ ] AC-1: Early draft
  - Given a build log that ends in P3
  - When the agent commits `build-report.md`
  - Then the hook refuses and names the command
- [ ] AC-2: Open phase
  - Given a build log with a P4 block
  - When the agent commits `build-report.md`
  - Then the commit passes
- [ ] AC-3: No run
  - Given a repo with no build log
  - When anyone commits
  - Then the check says nothing

## Dependencies

- None.
