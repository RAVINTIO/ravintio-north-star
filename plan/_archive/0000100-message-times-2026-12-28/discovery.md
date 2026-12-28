---
title: "Discovery - 0000100-message-times"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000100-message-times

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000096-remeasure-run-15-2026-12-28` |
| Git pre-flight | `feat/0000100-message-times starts at origin/main (PR #62)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.47.0`.
- `check-reply-prefix.mjs` reads the final reply only. No hook checks a message that the agent sends mid-turn.
- The hook exits when `plan/.orchestrator-active` is absent, so no check covers a reply between runs.
- The hook accepts a valid prefix with no time.
- In 0000096, one mid-turn message had no time, and no hook warned.
- In 0000096, two replies opened with a backtick. The log holds both as prefix misses, and `loop-continue` blocked a valid `Blocked:` line.
- The transcript holds one `assistant` entry per content block, each with a `timestamp` and a `message.id`.
- Constraining ADRs: ADR-0058 and ADR-0061 set the `loop-continue` hook.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: this run pulls in 0000099 and keeps its text in `backlog-entry.md`. Row 48 takes 0000097.
