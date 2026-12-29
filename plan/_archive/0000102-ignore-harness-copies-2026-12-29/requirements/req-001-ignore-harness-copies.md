---
title: "Requirement: REQ-001 - ignore-harness-copies"
summary: "Git ignores every harness copy, and still tracks .claudeignore."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - ignore-harness-copies

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000102-ignore-harness-copies
**Version:** 0.50.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I keep every harness copy out of git, so that `ravintio-north-star/` stays the one source.

## Functional Requirements
- The repo and pack `.gitignore` list the harness folders and boot files.
- Setup leaves the harness lines out of a `.gitignore` that a repo already has.

## Acceptance Criteria

- [ ] AC-1: Harness copies
  - Given a repo with the pack `.gitignore`
  - When setup or a harness writes a listed folder or boot file
  - Then git ignores it
- [ ] AC-2: Shared files
  - Given the same repo
  - When git reads `.claudeignore` and `plan/state/claude-code.md`
  - Then no ignore rule matches them
- [ ] AC-3: An existing file
  - Given a repo with its own `.gitignore`
  - When setup runs
  - Then setup adds the run-file lines and no harness line

## Dependencies

- ADR-0018 sets the run-file lines that setup adds.
