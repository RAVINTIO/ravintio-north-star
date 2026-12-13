---
title: "Requirement: REQ-001 - fresh-facts"
summary: "The draft takes the comparison runs and the P0 target from plan/token-baseline.md."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - fresh-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000094-p0-fresh-facts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent on a re-measure run, I get a draft with current comparison runs, so P0 fixes fewer facts.

## Functional Requirements
- `run-facts.mjs` exports `remeasures(root)`, which lists each re-measure section in file order.
- Each entry holds the feature id, the mean per response, and the P0 response count.
- `p0-draft.mjs` swaps each list of two or more re-measure ids for the last two re-measures.
- It swaps each run of re-measure mean bullets for bullets of the last two re-measures.
- It swaps each other mention of the like run's comparison run for the last re-measure.
- On a line that names P0 and that run, it swaps the old P0 count for the new one.
- Without `plan/token-baseline.md`, the draft runs as before.

## Acceptance Criteria
- [ ] AC-1: The reader
  - Given a `plan/token-baseline.md` with three re-measure sections
  - When a test calls `remeasures`
  - Then it returns three entries with their ids, means, and P0 counts
- [ ] AC-2: The swaps
  - Given a like run that compares with the two re-measures before it
  - When the agent drafts P0 and P1 from it
  - Then each id list, mean list, comparison run, and P0 count names the last two re-measures
  - And no `Review:` line names a swapped fact
- [ ] AC-3: No baseline file
  - Given a repo with no `plan/token-baseline.md`
  - When the agent drafts P0
  - Then the drafts match the drafts before this change, and the full suite passes

## Dependencies
- ADR-0066 sets `run-facts.mjs`. ADR-0073 sets the comparison runs.
