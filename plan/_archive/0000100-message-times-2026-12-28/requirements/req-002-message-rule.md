---
title: "Requirement: REQ-002 - message-rule"
summary: "The boot template and the hook docs ask for the time on every message."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - message-rule

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I see the local time at the start of every message, so that I can follow a run at a glance.

## Functional Requirements
- The boot template, `CLAUDE.md`, and the hook docs state the rule.

## Acceptance Criteria
- [ ] AC-1: The rule
  - Given the boot template
  - When an agent reads it
  - Then it asks for the time on every message

## Dependencies
- REQ-001 adds the check that the docs describe.
