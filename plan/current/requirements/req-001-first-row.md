---
title: "Requirement: REQ-001 - first-row"
summary: "The loop starts, pushes, and raises a PR in a new repo."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - first-row

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000122-live-trial
**Version:** 0.65.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I want the first run in a new repo to work, so that I can trust the pack from the start.

## Functional Requirements
- `run-start.mjs` accepts an empty `plan/current/`.
- The `pre-push` hook passes the first push with no git error.
- `ship-draft.mjs` writes the feature id once.

## Acceptance Criteria

- [ ] AC-1: First row
  - Given a repo after setup
  - When `run-start.mjs` runs
  - Then it opens P0
- [ ] AC-2: First push
  - Given a remote with no `main`
  - When the hook runs
  - Then it exits 0 and prints nothing
- [ ] AC-3: Title
  - Given a title that starts with the feature id
  - When `ship-draft.mjs` runs
  - Then the id stands there once

## Dependencies

- None.
