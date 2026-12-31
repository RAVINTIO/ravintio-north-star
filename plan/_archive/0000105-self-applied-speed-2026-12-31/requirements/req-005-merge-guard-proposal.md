---
title: "Requirement: REQ-005 - merge-guard-proposal"
summary: "A tested fix waits for the human."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-005 - merge-guard-proposal

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-005
**Priority:** must-have

## User Story

As the human, I get a tested `merge-guard` fix to apply, so that I decide on the guard.

## Functional Requirements
- The backlog entry 0000104 holds a patch, its tests, and the apply steps.
- The live hook and its pack source stay unchanged.

## Acceptance Criteria

- [ ] AC-1: Reads pass
  - Given the patched copy
  - When it gets a read-only `gh` call
  - Then it exits 0
- [ ] AC-2: Writes blocked
  - Given the patched copy
  - When it gets a write, a chain, a pipe, a redirect, or a substitution
  - Then it exits 2
- [ ] AC-3: Live hook
  - Given the bundle diff
  - When a reader checks it
  - Then `merge-guard.mjs` has no change

## Dependencies

- None.
