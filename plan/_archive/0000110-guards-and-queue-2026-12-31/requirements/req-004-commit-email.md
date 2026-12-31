---
title: "Requirement: REQ-004 - commit-email"
summary: "The run start checks the commit email."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - commit-email

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000110-guards-and-queue
**Version:** 0.53.0
**Source:** US-004
**Priority:** must-have

## User Story

As the human, I learn at the run start that GitHub may reject my commit email, so that no push fails late.

## Functional Requirements
- `run-start.mjs` reads the author and committer identity that git would use.
- It warns when `origin` is on GitHub and an address is not a GitHub noreply address.
- It never prints the address and never stops the start.

## Acceptance Criteria

- [ ] AC-1: Private address
  - Given a GitHub `origin` and another address
  - When the run starts
  - Then it prints a warning with the fix and exits 0
- [ ] AC-2: Noreply address
  - Given a GitHub `origin` and a noreply address
  - When the run starts
  - Then it prints `Commit email: ok`
- [ ] AC-3: Other host
  - Given an `origin` that is not on GitHub
  - When the run starts
  - Then it prints that it did not check

## Dependencies

- None.
