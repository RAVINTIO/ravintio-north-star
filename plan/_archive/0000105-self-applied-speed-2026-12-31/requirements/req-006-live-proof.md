---
title: "Requirement: REQ-006 - live-proof"
summary: "Parallel subagents build this bundle on one branch."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-006 - live-proof

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-006
**Priority:** must-have

## User Story

As the human, I see one bundle built by parallel subagents, so that I know the rules work.

## Functional Requirements
- Four subagents build REQ-001, REQ-002, REQ-004, and REQ-005 at the same time.
- The lead commits, and the run reports its lead, active, and idle time and its Ship share.

## Acceptance Criteria

- [ ] AC-1: No clash
  - Given four subagents in one tree
  - When they finish
  - Then each changed only its own files
- [ ] AC-2: Times
  - Given the finished run
  - When `lead-time.mjs` reads it
  - Then the reply reports all four values

## Dependencies

- None.
