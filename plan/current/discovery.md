---
title: "Discovery - 0000102-ignore-harness-copies"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000102-ignore-harness-copies

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000101-progress-watch-2026-12-28` |
| Git pre-flight | `feat/0000102-ignore-harness-copies starts at origin/main (PR #65)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.49.0`.
- The repo and pack `.gitignore` list `.claude/` and `CLAUDE.md`, and git tracks neither.
- The `framework` pack lists 11 harness paths. The `zero` pack lists the two Claude Code paths.
- Both packs track `.claudeignore` and `plan/state/`.
- If a repo has its own `.gitignore`, neither pack adds a harness line to it.
- Decision 0360 of `zero` rejected those lines, because they would ignore files that a repo tracks.
- The `zero` setup for Codex writes `.codex/`, which the `framework` list lacks.
- Constraining ADRs: ADR-0018 sets the run-file lines that setup adds.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
