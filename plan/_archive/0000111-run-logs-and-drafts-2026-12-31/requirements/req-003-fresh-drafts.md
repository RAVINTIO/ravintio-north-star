---
title: "Requirement: REQ-003 - fresh-drafts"
summary: "A draft holds current facts or a marked gap."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - fresh-drafts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000111-run-logs-and-drafts
**Version:** 0.54.0
**Source:** US-003
**Priority:** must-have

## User Story

As the agent, I get drafts that hold current facts or a marked gap, so that no stale fact ships.

## Functional Requirements
- `p0-draft.mjs` fills the problem, the goal, and the branch-point commits from current sources.
- It replaces each other stale fact with a `{{gap}}` that names what to write.
- It never copies a test count, a self-correction count, or a `verified` outcome.
- The design confirmation, the consistency check, and the archive refuse a leftover gap.
- The PR body holds no front matter from the evidence file.

## Acceptance Criteria

- [ ] AC-1: Drafted facts
  - Given a like run with stale rows, ids, and commits
  - When the agent drafts P0 and P1
  - Then each such fact is current or a gap, and a `Review:` line names each gap
- [ ] AC-2: Drafted reports
  - Given a like run with counts and outcomes
  - When the agent drafts P3
  - Then each count and each `verified` outcome is a gap
- [ ] AC-3: Leftover gap
  - Given a design, plan, or report that holds a gap
  - When the agent confirms, checks, or archives it
  - Then the script refuses and names the file

## Dependencies

- None.
