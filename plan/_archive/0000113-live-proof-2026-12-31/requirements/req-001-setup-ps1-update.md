---
title: "Requirement: REQ-001 - setup-ps1-update"
summary: "A test runs setup.ps1 --update for real."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - setup-ps1-update

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000113-live-proof
**Version:** 0.56.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I update a pack with `setup.ps1 --update`, so that a Windows repo gets the same result as `setup.sh`.

## Functional Requirements
- A pack test runs `setup.ps1 --update` in a temporary repo that holds an older pack.
- The test skips where PowerShell 7 is missing.

## Acceptance Criteria

- [ ] AC-1: Update
  - Given a repo with a pack that lacks `north-star-update.mjs`
  - When `setup.ps1 claude-code --update` runs
  - Then the pack holds the script, a commit records it, and the north star gains the goal queue
- [ ] AC-2: Healthy install
  - Given the updated repo
  - When `setup.ps1 claude-code --doctor` runs
  - Then it exits 0

## Dependencies

- None.
