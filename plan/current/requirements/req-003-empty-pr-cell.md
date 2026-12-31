---
title: "Requirement: REQ-003 - empty-pr-cell"
summary: "An empty PR cell gets its post-merge records."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - empty-pr-cell

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0
**Source:** US-003
**Priority:** must-have

## User Story

As the human, I get the post-merge records for a row with an empty PR cell, so that no run needs a hand edit.

## Functional Requirements
- `post-squash.mjs` accepts a dash or an empty PR cell in an `active` row.
- It still refuses a row that holds a PR link.

## Acceptance Criteria

- [ ] AC-1: Empty cell
  - Given an `active` row with an empty PR cell
  - When the script runs
  - Then it writes the shipped status and the PR link
- [ ] AC-2: Filled cell
  - Given an `active` row with a PR link
  - When the script runs
  - Then it exits 2 and changes no file

## Dependencies

- None.
