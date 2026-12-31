---
title: "Requirement: REQ-001 - complete-update"
summary: "An update brings the goal queue and offers the fast speed."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - complete-update

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000105-self-applied-speed
**Version:** 0.52.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I update the pack and get the goal queue and the speed offer, so that I write no prompt.

## Functional Requirements
- Setup adds a missing `## Next goals` section to `plan/north-star.md` on every run, so an update from an older pack also gets it.
- If the speed is `standard` or missing, setup offers `fast`. It changes the value only after a typed yes in a terminal.
- Setup changes no goal, status, or quality bar text.

## Acceptance Criteria

- [ ] AC-1: Missing section
  - Given a north star with no `## Next goals`
  - When `setup.sh`, `setup.ps1`, or the update runs
  - Then the section follows `## Goal` with `None.`, and all other text is the same
- [ ] AC-2: Speed offer
  - Given a `standard` speed and no terminal
  - When setup runs
  - Then it prints how to set `fast` and changes nothing
- [ ] AC-3: Agreed speed
  - Given a `standard` speed and a yes at the prompt
  - When setup runs
  - Then the speed reads `fast`
## Dependencies

- None.
