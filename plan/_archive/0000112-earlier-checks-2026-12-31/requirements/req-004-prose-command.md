---
title: "Requirement: REQ-004 - prose-command"
summary: "The implement skill names the prose command."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - prose-command

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Source:** US-004
**Priority:** must-have

## User Story

As the agent, I read the prose command in the implement skill, so that I check prose before a commit.

## Functional Requirements
- The implement skill names `prose-check.mjs check --files` for each changed Markdown file.

## Acceptance Criteria

- [ ] AC-1: Command named
  - Given the implement skill
  - When the agent reads its docs step
  - Then the full command is there

## Dependencies

- None.
