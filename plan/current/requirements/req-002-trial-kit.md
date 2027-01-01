---
title: "Requirement: REQ-002 - trial-kit"
summary: "One command sets up a sample repo with a local stand-in for GitHub."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - trial-kit

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000122-live-trial
**Version:** 0.65.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want to try the loop on a toy project first, so that I see how it behaves.

## Functional Requirements
- `trial.mjs setup {folder}` creates the repo, the bare remote, the stand-in, and the goal.
- It prints the command that starts the session, and never runs it.
- The stand-in serves each GitHub call of the loop from local files.

## Acceptance Criteria

- [ ] AC-1: Setup
  - Given an empty folder
  - When `trial.mjs setup` runs
  - Then the repo holds the pack, the goal, and a note, and the work tree is clean
- [ ] AC-2: Isolation
  - Given the printed command
  - When a person reads it
  - Then it puts the stand-in first and names a host that does not exist
- [ ] AC-3: Stand-in
  - Given a pushed branch
  - When `gh api` creates and checks a PR
  - Then the calls of `ci-wait.mjs` and `main-health.mjs` succeed

## Dependencies

- None.
