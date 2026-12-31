---
title: "Requirement: REQ-002 - nightly-record"
summary: "The report holds the result of the real nightly runs."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - nightly-record

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000114-language-standards
**Version:** 0.57.0
**Source:** US-002
**Priority:** must-have

## User Story

As the human, I read the result of the real nightly runs, so that I know both paths work.

## Functional Requirements
- `plan/north-star-report.md` holds the run id, the job results, and the `ci-lanes.mjs` exit code of both runs.

## Acceptance Criteria

- [ ] AC-1: Failure path
  - Given nightly run 52926636772 with `prove_failure`
  - When `ci-lanes.mjs nightly` reads it
  - Then it exits 1 and names the planned job
- [ ] AC-2: Pass path
  - Given nightly run 52926865803 without the input
  - When `ci-lanes.mjs nightly` reads it
  - Then it exits 0

## Dependencies

- None.
