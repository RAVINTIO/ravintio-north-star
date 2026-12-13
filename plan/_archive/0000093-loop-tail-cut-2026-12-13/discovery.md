---
title: "Discovery - 0000093-loop-tail-cut"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000093-loop-tail-cut

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000092-remeasure-run-13-2026-12-12` |
| Git pre-flight | `feat/0000093-loop-tail-cut starts at origin/main (PR #54)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.42.0`.
- Row 42 asks the loop end to write the re-measure record, the report update, and the PR body from the meter output.
- In 0000092, the loop tail after the final merge took 22 responses and 2,269,940 tokens, 43% of the run with the tail.
- The loop end wrote three records by hand in 0000092 (commit `baf724b`, PR #53):
  - a `## Re-measure:` section of 49 lines in `plan/token-baseline.md`
  - a row and a measurement line in `plan/north-star-report.md`, plus new summary bullets
  - the loop-end PR body with Summary, Result, and Test plan sections
- `token-meter.mjs --json` prints each phase row and the total. The records need only those numbers, the baseline, and earlier re-measure totals.
- The 0000092 comparison table held 8 earlier runs and 18 columns.
- Caps that bind the change:
  - `body-trim.test.mjs` caps all skill bodies at 62,100. They hold 62,091, so the new step goes in a reference.
  - `north-star-files.md` already has a Pack Index row for a write of `plan/north-star-report.md`.
- Constraining ADRs: ADR-0036 sets the meter. ADR-0039, ADR-0044, and ADR-0056 set the re-measure section. ADR-0065 and ADR-0066 set the draft scripts and `run-facts.mjs`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
