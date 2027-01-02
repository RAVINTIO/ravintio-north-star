---
title: "Requirement: REQ-001 - plain-reads"
summary: "A plain GitHub read passes the guard, and each merge outside the two shapes stays blocked."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - plain-reads

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000104-merge-guard-reads
**Version:** 0.67.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I want the agent to read GitHub without a refusal, so that it works on without me.

## Functional Requirements
- The hook passes `gh pr list`, `gh pr view`, `gh run list`, and a `gh api` GET with listed flags.
- The hook blocks a write, a chain, a pipe, a redirect, and a substitution.
- The hook blocks a merge call with split words.

## Acceptance Criteria

- [ ] AC-1: Read
  - Given a `gh api` GET that names a merge setting
  - When the agent runs it alone
  - Then the hook passes it
- [ ] AC-2: Write
  - Given a merge call outside the two shapes
  - When the agent runs it
  - Then the hook blocks it
- [ ] AC-3: Split words
  - Given a merge call with quotes inside a word
  - When the agent runs it
  - Then the hook blocks it

## Dependencies

- None.
