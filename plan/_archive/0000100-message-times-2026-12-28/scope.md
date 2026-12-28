---
title: "Scope - message-times"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - message-times

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0

## In Scope

- `check-reply-prefix.mjs` checks the time on the final reply and on each mid-turn message.
- The time check also runs between runs, in a repo that holds `plan/north-star.md`.
- The three Stop hooks that read a prefix ignore Markdown marks around it.
- The boot template, `CLAUDE.md`, and the hook docs state the rule.

## Out of Scope

- A hook that blocks a turn over a missing time.
- A check of subagent messages.

## Deferred

Nothing deferred.
