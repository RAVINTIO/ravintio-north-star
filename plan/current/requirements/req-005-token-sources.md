---
title: "Requirement: REQ-005 - token-sources"
summary: "The meter ranks what fills the context."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-005 - token-sources

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Source:** US-005
**Priority:** must-have

## User Story

As the human, I read a ranked list of token sources, so that I know what to cut next.

## Functional Requirements
- `token-meter.mjs --sources` ranks each source by the tokens it carries through later responses.
- The output holds names and counts only.

## Acceptance Criteria

- [ ] AC-1: Ranking
  - Given a transcript with two tools of different result sizes
  - When the meter runs with `--sources`
  - Then the larger carried source comes first
- [ ] AC-2: Compaction
  - Given a transcript with a compact summary
  - When the meter runs
  - Then text before the summary stops counting there
- [ ] AC-3: No text
  - Given a transcript with a secret-like string
  - When the meter runs
  - Then the output does not hold it

## Dependencies

- None.
