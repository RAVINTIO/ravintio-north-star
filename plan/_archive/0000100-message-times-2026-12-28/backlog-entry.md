---
title: "Backlog Entry: 0000099 - Time on each message in the code harness"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "orchestration"
---
# Backlog Entry: 0000099 - Time on each message in the code harness

**Source feature:** none (human request)

**Source phase:** none (human request)

**Deferral source:** human request

**Date filed:** 2026-12-28

---

## Problem

The human wants each message that the agent sends in the code harness to carry the time, as it does in the zero repo.

Zero holds these parts, read at commit `ff015a3d`:

- `clock-context.mjs` runs after every tool call and returns `Local time: hh:mm` (zero ADR-0319).
- `check-design.mjs` gives the time when the human sends a prompt.
- `check-reply-prefix.mjs` runs at the Stop event. It warns when the leading `hh:mm` is more than 2 minutes off the clock (zero ADR-0305).
- `standards/roadmap-standards.md` says every reply begins with the local time, and that an agent never estimates it.

This pack already holds the three hooks, and `clock-context.mjs` is the same file. Two gaps remain in the enforcement:

- `check-reply-prefix.mjs` checks the final reply of a turn only. Nothing checks a message the agent sends mid-turn.
- The hook skips the check when `plan/.orchestrator-active` is absent, so replies between runs go unchecked. It also accepts a prefix with no time.

`ravintio-north-star/pipeline-reference.md` holds the rule that an agent never estimates a time. No rule here says that a mid-turn message needs one.

## Suggested Action

Require `hh:mm` at the start of every message, mid-turn messages included. Take the time from the latest clock hook value. State the rule in `CLAUDE.md` and the boot template. Then extend `check-reply-prefix.mjs` to warn on a missing time and to read the mid-turn messages of the turn.

## Why Deferred

The human asked for the backlog entry directly. The hook change needs its own design and tests.
