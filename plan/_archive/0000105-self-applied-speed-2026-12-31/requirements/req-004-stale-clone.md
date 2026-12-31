---
title: "Requirement: REQ-004 - stale-clone"
summary: "A session start warns about a stale clone."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-004 - stale-clone

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-004
**Priority:** must-have

## User Story

As the human, I get a warning about a stale clone, so that no session builds on old code.

## Functional Requirements
- `clone-check.mjs` fetches, then compares the clone with GitHub `main`.
- It warns when the clone is behind, or when the branch belongs to a shipped feature.
- It changes no file and no branch.

## Acceptance Criteria

- [ ] AC-1: Stale clone
  - Given a clone behind `origin/main`, or a branch whose feature id has an archive on `origin/main`
  - When the session starts
  - Then the hook prints the commit count or names the shipped feature
- [ ] AC-2: Uncommitted work
  - Given a stale clone with uncommitted files
  - When the check runs
  - Then every file stays, and the warning says to keep them
- [ ] AC-3: Offline
  - Given a remote that cannot be read
  - When the check runs
  - Then it says the fetch failed and exits 0

## Dependencies

- None.
