---
title: "Requirement: REQ-001 - progress-watch"
summary: "A script reports each progress event of a feature once, and the orchestrator relays it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - progress-watch

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000101-progress-watch
**Version:** 0.49.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I get one line per progress event of a feature, so that I can follow a long run.

## Functional Requirements
- `progress-watch.mjs` prints one line per progress event of one feature branch.
- A state file keeps what the script reported, so a restart repeats nothing.
- The dispatch reference tells the orchestrator to start the watch and relay each line.

## Acceptance Criteria
- [ ] AC-1: The events
  - Given a feature branch with a build log and a pull request
  - When its phase, pull request, head commit, or a check changes
  - Then the script prints one line for each change
- [ ] AC-2: The restart
  - Given a state file from an earlier start
  - When the script starts again
  - Then it prints only the events since that state
- [ ] AC-3: The relay
  - Given a feature that goes to a background subagent
  - When the orchestrator reads the dispatch reference
  - Then it finds the command, the relay rule, and the failed check rule

## Dependencies
- `ci-wait.mjs` (ADR-0025) for the API pattern, and the subagent wait (ADR-0061).
