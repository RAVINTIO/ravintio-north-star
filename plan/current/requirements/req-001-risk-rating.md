---
title: "Requirement: REQ-001 - risk-rating"
summary: "A script rates each diff by what it touches and names the reasons."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - risk-rating

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000120-risk-and-recovery
**Version:** 0.63.0
**Source:** US-001
**Priority:** must-have

## User Story

As an engineer, I want risky changes to stand out, so that care goes where it counts.

## Functional Requirements
- `risk-rate.mjs rate` prints high, medium, or low, with one line per reason.
- Schema, sign-in, money, delivery, guards, dependencies, weaker tests, and size over 1,000 lines rate high.
- A repo adds paths in `ravintio-overrides/risk-paths.txt`.

## Acceptance Criteria

- [ ] AC-1: High
  - Given a diff that touches a migration, a workflow, or a skipped test
  - When `rate` runs
  - Then it prints high and names each reason
- [ ] AC-2: Low
  - Given a diff of docs, records, or added tests only
  - When `rate` runs
  - Then it prints low
- [ ] AC-3: Own paths
  - Given a path in `risk-paths.txt`
  - When `rate` runs on a diff that touches it
  - Then it prints high

## Dependencies

- None.
