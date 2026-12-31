---
title: "Requirement: REQ-001 - merge-guard-proposal"
summary: "A tested proposal catches split merge calls."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - merge-guard-proposal

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I get one tested `merge-guard` proposal that also catches split merge calls, so that I apply one patch.

## Functional Requirements
- The patch in backlog 0000104 also reads the text as the shell joins it.
- It trips when flags alone stand between `pr` and `merge`.
- The live hook and the pack hook stay unchanged.

## Acceptance Criteria

- [ ] AC-1: Split calls
  - Given the patched hook and each split form from backlog 0000109
  - When the hook reads the command
  - Then it exits 2
- [ ] AC-2: Reads and shapes
  - Given the patched hook, a plain read, and both squash-merge shapes
  - When the hook reads each command
  - Then it exits 0
- [ ] AC-3: Live hook
  - Given this branch
  - When the agent compares both hook copies with `origin/main`
  - Then neither copy differs

## Dependencies

- None.
