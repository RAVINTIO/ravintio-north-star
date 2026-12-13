---
title: "Discovery - 0000094-p0-fresh-facts"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000094-p0-fresh-facts

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000093-loop-tail-cut-2026-12-13` |
| Git pre-flight | `feat/0000094-p0-fresh-facts starts at origin/main (PR #55) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.43.0`.
- Row 43 asks `p0-draft.mjs` to take the comparison runs and the P0 target from `plan/token-baseline.md`.
- In 0000092, the P0 draft copied 9 stale facts from 0000089 across 3 files. P0 took 16 responses against 12 in 0000089.
- The stale facts took four shapes:
  - a list of re-measure ids, such as "0000089, 0000087, 0000086, ..., and 0000058"
  - a list of re-measure means, one `` `{id}`: {mean} `` bullet per run
  - a single reference to the last re-measure, such as "repeats 0000089"
  - the P0 response count of the last re-measure, such as "the 12 in 0000089"
- The P1 requirement draft copied 3 more of the same shapes.
- ADR-0073 sets the comparison runs to the baseline and the last two re-measures.
- `run-facts.mjs` swaps the facts a script can read. It has no reader for `plan/token-baseline.md`.
- Constraining ADRs: ADR-0062 sets the draft. ADR-0066 sets `run-facts.mjs`. ADR-0068 adds the P1 and P3 drafts. ADR-0073 sets the comparison runs.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
