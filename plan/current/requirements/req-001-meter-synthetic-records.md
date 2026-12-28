---
title: "Requirement: REQ-001 - meter-synthetic-records"
summary: "The meter counts real model responses only."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - meter-synthetic-records

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000098-meter-synthetic-records
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter a run in any tool layer, so its response count holds real model responses only.

## Functional Requirements
- `token-meter.mjs` skips each record whose `message.model` is `<synthetic>`.
- The 0000095 record lands from the fixed meter.

## Acceptance Criteria
- [ ] AC-1: The skip
  - Given a transcript with one real response and one synthetic record in the same phase
  - When the agent meters the run
  - Then the phase shows 1 response and the token sums of the real one
- [ ] AC-2: Earlier records
  - Given the archived log of 0000092
  - When the agent meters it
  - Then it prints 38 responses and 3003591 tokens, and the full suite passes
- [ ] AC-3: The record
  - Given the archived log of 0000095
  - When the agent runs `remeasure-draft.mjs`
  - Then `plan/token-baseline.md` and `plan/north-star-report.md` hold its numbers

## Dependencies
- ADR-0036 sets the count. ADR-0073 sets the record.
