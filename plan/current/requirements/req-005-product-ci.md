---
title: "Requirement: REQ-005 - product-ci"
summary: "A run with product code needs a CI job beside the pack workflow."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-005 - product-ci

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000123-unattended-trial
**Version:** 0.66.0
**Source:** US-005
**Priority:** must-have

## User Story

As an engineer, I want a green check to cover my product, so that a merge with no human is safe.

## Functional Requirements
- `product-ci.mjs` exits 1 when `src/` holds product files and no other CI config exists.
- `run-archive.mjs` refuses on that exit.
- `workflow-metrics.mjs` counts a `Rework:` line with any words in its brackets.

## Acceptance Criteria

- [ ] AC-1: Missing
  - Given product files and only `ravintio.yml`
  - When the script runs
  - Then it exits 1 and names the fix
- [ ] AC-2: Present
  - Given a second workflow with a `run:` step
  - When the script runs
  - Then it exits 0
- [ ] AC-3: Rework
  - Given a line `Rework: REQ-001 (U6 review fixes): ...`
  - When the metrics run
  - Then they count 1

## Dependencies

- None.
