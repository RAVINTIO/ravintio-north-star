---
title: "Discovery - 0000101-progress-watch"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000101-progress-watch

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000100-message-times-2026-12-28` |
| Git pre-flight | `feat/0000101-progress-watch starts at origin/main (PR #63) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.48.0`.
- A consuming repo runs each feature in a background subagent, so the human hears nothing until it ends.
- The hand-written watch there expires after 30 minutes and reports its baseline again after a restart.
- That watch also mixes the pull requests of the orchestrator with those of the feature.
- `ci-wait.mjs` waits for one head commit and prints once, at the end.
- The pulls API takes a `head` filter of the form `owner:branch`.
- This repo runs its features inline, so each phase reply already reports progress.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: this run pulls in 0000097 and keeps its text in `backlog-entry.md`. No entry remains.
