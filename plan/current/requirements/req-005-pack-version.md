---
title: "Requirement: REQ-005 - pack-version"
summary: "The pack manifest holds the version that ships."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-005 - pack-version

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Source:** US-005
**Priority:** must-have

## User Story

As an agent that updates the pack, I read the shipped version in `component.yml`, so that I can spot an old copy.

## Functional Requirements
- `version-files.mjs` sets and checks the version in `ravintio-north-star/component.yml` in the pack's own repo.
- In a consumer repo, it leaves the pack manifest alone, because the product there has its own version.
- An override in `ravintio-overrides/instructions/` tells each session in this repo to set both files.

## Acceptance Criteria

- [ ] AC-1: Pack repo
  - Given a repo whose `product.yml` and pack manifest hold the same `id`
  - When `version-files.mjs set` runs
  - Then both files hold the new version
  - And `check` fails when they differ
- [ ] AC-2: Consumer repo
  - Given a repo whose `product.yml` holds another `id`
  - When `version-files.mjs set` runs
  - Then the pack manifest keeps its version, and `check` passes

## Dependencies

- None.
