---
title: "Requirement: REQ-002 - ci-lanes"
summary: "A script measures the CI jobs, and a nightly template ships."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - ci-lanes

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-002
**Priority:** must-have

## User Story

As the human, I see which CI jobs to move to nightly and the time saved, so that a PR waits less.

## Functional Requirements
- `ci-lanes.mjs` reads recent PR runs with `gh` and prints the time per job.
- It flags mutation, soak, load, and extra-browser jobs, and estimates the wall time that a move saves.
- The nightly template starts on `schedule` and `workflow_dispatch` only.
- The script reports a failed nightly run, which becomes the first row of the next bundle.

## Acceptance Criteria

- [ ] AC-1: Measured move
  - Given parallel jobs of 18 (mutation), 10 (long soak), and 9 minutes (end-to-end)
  - When the script runs
  - Then it says to move the first two and save 9 minutes, and it moves nothing for parallel jobs of 5 to 7 minutes
- [ ] AC-2: Triggers
  - Given the nightly template
  - When a test reads its triggers
  - Then it holds no push or pull request trigger
- [ ] AC-3: Failed nightly
  - Given a failed latest nightly run
  - When the script runs in nightly mode
  - Then it names the failed jobs and exits 1

## Dependencies

- None.
