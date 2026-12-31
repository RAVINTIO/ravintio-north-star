---
title: "Requirement: REQ-001 - sourced-standards"
summary: "The 30 placeholder files hold sourced library standards."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - sourced-standards

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000114-language-standards
**Version:** 0.57.0
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I read a preferred library for each common concern in 15 more languages, so that I choose from sourced guidance.

## Functional Requirements
- Each `prefer-avoid.md` holds tables with a preferred choice, an avoided choice, and a reason.
- Each `test-frameworks.md` holds one row per test type.
- Each file ends with a `## Sources` list of official pages and the date of the check.
- An `Avoid` cell names a library only when a source supports it. Otherwise it reads `N/A`.

## Acceptance Criteria

- [ ] AC-1: No placeholder
  - Given the library standards folder
  - When the suite reads it
  - Then no file holds a `TODO` line
- [ ] AC-2: Sources
  - Given the 30 files
  - When the suite reads them
  - Then each file has at least two `https` sources and a check date
- [ ] AC-3: True claims
  - Given a sample of claims from each language
  - When a second reader opens the cited pages
  - Then each claim holds, or the file changes

## Dependencies

- None.
