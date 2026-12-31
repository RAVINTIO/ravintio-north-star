---
title: "Discovery - 0000110-guards-and-queue"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000110-guards-and-queue

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000105-self-applied-speed-2026-12-31` |
| Git pre-flight | `feat/0000110-guards-and-queue holds origin/main (PR #70)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.52.0`.
- All four items still fail in the current code:
  - `merge-guard.mjs` reads the raw text only, so quotes inside a word or flags after `pr` miss the tripwire.
  - `goal-next.mjs` finds headings with a regular expression and replaces each CRLF.
  - `post-squash.mjs` needs the row to end in `| active | - |`.
  - `run-start.mjs` does not read the commit email.
- `north-star-update.mjs` already skips fences and keeps line endings.
- Constraining ADRs: ADR-0007 sets the merge shapes. ADR-0080 leaves the `merge-guard` change to the human.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: this row serves 0000104, 0000106, and 0000109.
