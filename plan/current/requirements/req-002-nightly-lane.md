---
title: "Requirement: REQ-002 - nightly-lane"
summary: "This repo runs a nightly workflow with a provable failure path."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - nightly-lane

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000113-live-proof
**Version:** 0.56.0
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I run a nightly workflow in this repo, so that the pass and failure paths both have proof.

## Functional Requirements
- `.github/workflows/nightly.yml` starts on `schedule` and `workflow_dispatch` only.
- It runs the `setup.ps1` test on Windows and the pack suite on macOS. The PR lane runs neither system.
- A manual start with `prove_failure` fails one job on purpose.

## Acceptance Criteria

- [ ] AC-1: Triggers
  - Given the workflow file
  - When the suite reads it
  - Then it names no `push` and no `pull_request` trigger, and it has read-only permission
- [ ] AC-2: Failure path
  - Given the workflow on `main`
  - When a manual start sets `prove_failure`
  - Then `ci-lanes.mjs nightly` exits 1 and names the job
- [ ] AC-3: Pass path
  - Given the workflow on `main`
  - When a manual start leaves `prove_failure` off
  - Then `ci-lanes.mjs nightly` exits 0

## Dependencies

- None.
