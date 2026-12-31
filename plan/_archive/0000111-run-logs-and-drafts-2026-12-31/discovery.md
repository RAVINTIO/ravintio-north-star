---
title: "Discovery - 0000111-run-logs-and-drafts"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000111-run-logs-and-drafts

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000110-guards-and-queue-2026-12-31` |
| Git pre-flight | `feat/0000111-run-logs-and-drafts holds origin/main (PR #71) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.53.0`.
- All six items still fail in the current code:
  - `build-log-mark.mjs` reads and writes the log with no lock, so two subagents can lose a line.
  - `GREEN` runs no test. The script only checks that a second passed.
  - A docs unit needs a `RED` line before `Done`.
  - `build-log-phase.mjs line` accepts a time in the text.
  - A draft for row 57 copies stale rows, commit hashes, test counts, and `verified` outcomes.
  - `remeasure-draft.mjs` always sets the `Achieved` time.
- `ship-draft.mjs` leaves front matter from the evidence file in the PR body. PR #71 showed it.
- Constraining ADRs: ADR-0062, ADR-0066, ADR-0068, and ADR-0074 set the drafts. ADR-0067 sets the marker wait.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: 0000104 is open and waits for the human.
