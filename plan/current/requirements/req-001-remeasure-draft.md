---
title: "Requirement: REQ-001 - remeasure-draft"
summary: "One command writes the re-measure records from the meter output."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - remeasure-draft

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000093-loop-tail-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent at the loop end, I run one command for the re-measure records, so the tail takes fewer responses.

## Functional Requirements
- `remeasure-draft.mjs {feature-id} --pr {n} --body {file}` reads the newest archive of the feature.
- It runs `token-meter.mjs --json` on the archived build log, without and with `--until now`.
- It appends a `## Re-measure: {feature-id}` section to `plan/token-baseline.md`.
- It adds the run's rows to `plan/north-star-report.md`, sets the `**Achieved:**` time, and rewrites the results bullets.
- It writes the loop-end PR body to `{file}`.
- It compares with the baseline and the last two re-measure sections.
- It refuses with exit 2, one stderr line, and no write when a source is missing or the section exists.
- `north-star-files.md` and its `.claude/skills` copy name the command for the loop end after a re-measure row.

## Acceptance Criteria
- [ ] AC-1: The record
  - Given a fixture repo with a baseline, two re-measures, an archive, and transcripts
  - When the test runs the script
  - Then `plan/token-baseline.md` ends with the new section
  - And the section holds the meter totals, the post-merge row, and the change from the three comparison runs
- [ ] AC-2: The report
  - Given the same fixture
  - When the test runs the script
  - Then the report holds the new shipped row, the new measurement row, and the new results bullets
- [ ] AC-3: The PR body and the refusals
  - Given the same fixture
  - When the test runs the script
  - Then the body file holds Summary, Result, and Test plan sections
  - And a second run exits 2 and changes no file
- [ ] AC-4: The loop-end step
  - Given `north-star-files.md`
  - When the test reads it
  - Then it names `remeasure-draft.mjs`, and the `.claude` copy matches

## Dependencies
- `token-meter.mjs` (ADR-0036, ADR-0056) and `run-facts.mjs` (ADR-0066).
