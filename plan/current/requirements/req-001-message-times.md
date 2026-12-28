---
title: "Requirement: REQ-001 - message-times"
summary: "Every message starts with the local time, and the Stop hook warns on a miss."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - message-times

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I see the local time at the start of every message, so that I can follow a run at a glance.

## Functional Requirements
- `check-reply-prefix.mjs` checks the time on the final reply and on each mid-turn message.
- The time check also runs between runs, in a repo that holds `plan/north-star.md`.
- The three Stop hooks that read a prefix ignore Markdown marks around it.

## Acceptance Criteria
- [ ] AC-1: The final reply
  - Given a repo with `plan/north-star.md`
  - When a turn ends with a reply that has no time
  - Then the hook warns and logs one miss
- [ ] AC-2: Mid-turn messages
  - Given a transcript with a mid-turn message
  - When its time is missing or over 2 minutes off its timestamp
  - Then the hook warns with the count and logs the first miss
- [ ] AC-3: Markdown marks
  - Given a reply such as `05:13 P3 Validate: Blocked: x` in backticks
  - When the Stop hooks read it
  - Then they treat it as the plain line

## Dependencies
- `check-reply-prefix.mjs`, `loop-continue.mjs` (ADR-0058), and `clock-context.mjs`.
