---
title: "Backlog Entry: 0000097 - Live progress updates during the loop"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "orchestration"
---
# Backlog Entry: 0000097 - Live progress updates during the loop

**Source feature:** none (human request)

**Source phase:** none (human request)

**Deferral source:** human request

**Date filed:** 2026-12-27

---

## Problem

The orchestrator runs each feature in a background subagent and reports only when the subagent hands back. A feature takes one to three hours, so the human hears nothing for that long. In a consuming repo, the human said the wait was dull and asked for updates as the work moves on. After the orchestrator started relaying each step, the human said the updates were better.

The orchestrator then armed a watch by hand for each feature. The watch polled these sources every 45 seconds and printed one line per change:

- the last `### P{n}` heading in the feature worktree's `plan/current/build-log.md`
- each pull request opened or merged after a known number
- each new push to an open pull request, which restarts CI
- each CI check as it reaches pass or fail

The orchestrator relayed each line to the human in one or two sentences. On a failed check it read the failing test names from the job log and said whether the change caused the failure.

The hand-written watch has gaps:

- It expires after 30 minutes and needs re-arming.
- It reports its own baseline again after a restart.
- It mixes the orchestrator's own pull requests with the feature's.

## Suggested Action

Ship a script, such as `scripts/progress-watch.mjs`, that emits one line per phase change, pull request change, push, and check result. Give it a known starting state, so a restart reports only new events. Have the orchestrator skill start it with each feature and relay each line. On a failed check, the orchestrator reads the failing test names and says whether the change caused them.

## Why Deferred

The human asked for the backlog entry directly. The script and the skill change need their own design and tests.
