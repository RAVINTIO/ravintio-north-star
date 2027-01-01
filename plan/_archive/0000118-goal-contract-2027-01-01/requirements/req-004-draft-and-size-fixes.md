---
title: "Requirement: REQ-004 - draft-and-size-fixes"
summary: "The drafts keep no stale speed, count, or order, and the size warning covers 5% room."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - draft-and-size-fixes

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000118-goal-contract
**Version:** 0.61.0
**Source:** US-004
**Priority:** must-have

## User Story

As the agent, I get drafts and warnings that fit this run, so that I fix nothing by hand.

## Functional Requirements
- `p0-draft.mjs` leaves `AC-3` alone and marks a speed comparison as a gap.
- `ship-draft.mjs` marks a sentence on the order of a pair as a gap.
- `size-caps.mjs` warns at 5% room or less.

## Acceptance Criteria

- [ ] AC-1: P0 draft
  - Given a like run with `AC-3` and a speed comparison
  - When `p0-draft.mjs` runs
  - Then the criterion number stays and the speed sentence is a gap
- [ ] AC-2: Ship draft
  - Given a changelog with "first of the pair"
  - When `ship-draft.mjs` runs
  - Then the sentence is a gap with a `Review:` line
- [ ] AC-3: Size
  - Given a text with exactly 5% room
  - When `size-caps.mjs --low` runs
  - Then it prints the text

## Dependencies

- None.
