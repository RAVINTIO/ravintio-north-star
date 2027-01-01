---
title: "Requirement: REQ-002 - review-gate"
summary: "A high-risk diff needs a clear review from a fresh context before the merge."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - review-gate

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0
**Source:** US-002
**Priority:** must-have

## User Story

As an engineer, I want a second pair of eyes on a risky diff, so that I need not watch each merge.

## Functional Requirements
- `risk-rate.mjs gate` passes a high-risk diff only with a clear review of that same diff.
- `run-archive.mjs` runs the gate and refuses without it.
- A later code change makes the review stale. A version bump does not.

## Acceptance Criteria

- [ ] AC-1: No review
  - Given a high-risk diff with no review
  - When `run-archive.mjs` runs
  - Then it refuses and names the gate
- [ ] AC-2: Stale review
  - Given a review of an older diff
  - When `gate` runs
  - Then it exits 1 and says that the code changed
- [ ] AC-3: Clear review
  - Given a clear review of the same diff
  - When `gate` runs
  - Then it exits 0, also after a version bump

## Dependencies

- None.
