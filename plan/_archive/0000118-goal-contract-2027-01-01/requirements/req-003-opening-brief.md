---
title: "Requirement: REQ-003 - opening-brief"
summary: "The loop opens with one short brief and does not wait."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - opening-brief

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000118-goal-contract
**Version:** 0.61.0
**Source:** US-003
**Priority:** must-have

## User Story

As an engineer, I read the plan and its assumptions once at the start, so that I can correct them early.

## Functional Requirements
- The loop skill prints the brief before the first row of a goal.
- The brief holds the outcomes, the bundles, and the assumptions that are costly to reverse.

## Acceptance Criteria

- [ ] AC-1: Brief
  - Given the loop skill
  - When a test reads it
  - Then it holds the brief step and says that the loop does not wait

## Dependencies

- None.
