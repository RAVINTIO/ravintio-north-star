---
title: "Requirement: REQ-002 - guard-texts"
summary: "The texts of the pack name the reads that pass."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - guard-texts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000104-merge-guard-reads
**Version:** 0.67.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want the rules to match the hook, so that the agent knows what it can run.

## Functional Requirements
- `hook-enforcement.md` and the pack `README.md` name the reads.
- The backlog holds no entry for work that shipped.

## Acceptance Criteria

- [ ] AC-1: Rule text
  - Given the patched hook
  - When the agent reads `hook-enforcement.md`
  - Then it finds the four reads
- [ ] AC-2: Backlog
  - Given the shipped patch
  - When the agent lists the backlog
  - Then 0000104 is not in it

## Dependencies

- None.
