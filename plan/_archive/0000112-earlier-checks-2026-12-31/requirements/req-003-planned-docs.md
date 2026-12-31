---
title: "Requirement: REQ-003 - planned-docs"
summary: "A plan lists each living doc that the change needs."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - planned-docs

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000112-earlier-checks
**Version:** 0.55.0
**Source:** US-003
**Priority:** must-have

## User Story

As the agent, I get a plan that lists each living doc the change needs, so that the plan misses none.

## Functional Requirements
- `consistency-check.mjs` reads the `update_when` globs in `docs/manifest/`.
- It reports each doc that a planned file triggers and the plan does not name.

## Acceptance Criteria

- [ ] AC-1: Missing doc
  - Given a plan that edits a skill and does not name the overview
  - When the consistency check runs
  - Then it reports the overview by path
- [ ] AC-2: Named doc
  - Given the same plan with the overview in it
  - When the check runs
  - Then it reports nothing for that doc
- [ ] AC-3: No manifests
  - Given a repo with no `docs/manifest/`
  - When the check runs
  - Then it reports nothing about docs

## Dependencies

- None.
