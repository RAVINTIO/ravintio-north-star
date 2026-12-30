---
title: "Requirement: REQ-001 - bundles"
summary: "A roadmap row holds a bundle, and one branch, PR, and record set serve all of it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - bundles

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000103-build-faster
**Version:** 0.51.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I get several features from one branch and one PR, so that each one costs less process.

## Functional Requirements
- A roadmap row is a bundle of about four features, or up to ten small fixes.
- One lead commits, and parallel subagents each write their own files on the same branch.
- A PR runs the essential checks, and slow suites run nightly.

## Acceptance Criteria

- [ ] AC-1: Bundle rule
  - Given a goal with several features
  - When the agent writes the roadmap
  - Then each row holds a bundle with one branch and one PR
- [ ] AC-2: Shared branch
  - Given a bundle with independent features
  - When P2 starts
  - Then subagents build them in parallel on the branch, with no worktrees
- [ ] AC-3: CI lanes
  - Given a repo with mutation or soak tests
  - When the agent writes its CI
  - Then those suites run nightly, and each job has a time limit

## Dependencies

- None.
