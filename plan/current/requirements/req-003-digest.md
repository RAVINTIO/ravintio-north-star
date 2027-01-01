---
title: "Requirement: REQ-003 - digest"
summary: "One command prints what shipped, what to review, and what waits."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - digest

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000121-steering-and-digest
**Version:** 0.64.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I want one page after a break, so that I read only what needs me.

## Functional Requirements
- `digest.mjs` prints five parts: now, waits for the human, worth a look, shipped, and next.
- Worth a look lists high-risk bundles, deviations, and accepted or open findings, with the ADR of each.
- `--since` takes a time, hours, or days. The default is 24 hours.

## Acceptance Criteria

- [ ] AC-1: What waits
  - Given a question with no answer
  - When `digest.mjs` runs
  - Then it prints the question with its options
- [ ] AC-2: Worth a look
  - Given a shipped bundle with an independent review and an accepted finding
  - When `digest.mjs` runs
  - Then it names the ADR and the finding
- [ ] AC-3: Window
  - Given a bundle that merged before the window
  - When `digest.mjs --since 1h` runs
  - Then it leaves the bundle out

## Dependencies

- None.
