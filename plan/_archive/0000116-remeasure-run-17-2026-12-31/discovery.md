---
title: "Discovery - 0000116-remeasure-run-17"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000116-remeasure-run-17

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000115-remeasure-run-16-2026-12-31` |
| Git pre-flight | `feat/0000116-remeasure-run-17 starts at origin/main (PR #76) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.58.0`.
- Comparison runs, by mean tokens per response:
  - `0000096-remeasure-run-15`: 99,399
  - `0000115-remeasure-run-16`: 88,975
- Both began after `/clear`. In 0000115, P0 took 5 responses.
- The re-measures 0000066 and 0000067 did not begin after `/clear`, so their means do not compare.
- Constraining ADRs: ADR-0039 sets the record. ADR-0044 adds the mean. ADR-0047 asks for a start after `/clear`. ADR-0053 lets the docs unit write `none`. ADR-0056 adds `--until`. ADR-0059 adds the read-range rule. ADR-0060 adds this row. ADR-0061 adds the subagent wait. ADR-0062 adds the P0 draft. ADR-0063 adds the repeat run. ADR-0072 adds the light-run section that this run follows. ADR-0073 adds the loop-end draft. ADR-0074 adds the fresh P0 facts. ADR-0075 drops the synthetic records from the meter. This run makes no new choice.
- Comparability findings:
  - Each earlier re-measure changed one line in `ravintio-north-star/docs/token-meter.md`. This run does the same.
  - This session began after `/clear`, so it carries no compacted summary.
  - No pack change landed after 0000115, so this pair shows the spread alone. Two record commits followed its merge.
  - The model and the tool layer match 0000115: `claude-opus-5-6` with shell calls in REPL scripts. The run speed also matches. Both runs are `fast`.
  - The meter counts from the Pipeline start, so it leaves out the resume checks before it.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 stays open, because the human applies its `merge-guard` proposal.
