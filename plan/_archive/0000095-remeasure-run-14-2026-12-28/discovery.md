---
title: "Discovery - 0000095-remeasure-run-14"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000095-remeasure-run-14

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000094-p0-fresh-facts-2026-12-13` |
| Git pre-flight | `feat/0000095-remeasure-run-14 starts at origin/main (PR #58) plus the merge record of PR #56` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.44.0`.
- Comparison runs, by mean tokens per response:
  - `0000089-remeasure-run-12`: 76,548
  - `0000092-remeasure-run-13`: 79,042
- Both began after `/clear`. In 0000092, P0 took 16 responses.
- Prior re-measures 0000066 and 0000067 did not begin after `/clear`, so their means do not compare.
- Constraining ADRs: ADR-0039 sets the record. ADR-0044 adds the mean. ADR-0047 asks for a start after `/clear`. ADR-0053 lets the docs unit write `none`. ADR-0056 adds `--until`. ADR-0059 adds the read-range rule. ADR-0060 adds this row. ADR-0061 adds the subagent wait. ADR-0062 adds the P0 draft. ADR-0064 to ADR-0071 add the changes from roadmap rows 28 to 36. ADR-0063 adds the repeat in 0000087. ADR-0072 adds the light-run section that 0000092 measured. ADR-0073 adds the loop-end draft. ADR-0074 adds the fresh P0 facts. This run makes no new choice.
- Comparability findings:
  - Each earlier re-measure changed one line in `ravintio-north-star/docs/token-meter.md`. This run does the same.
  - This session began with fresh context, so it carries no compacted summary.
  - Rows 42 and 43 landed after 0000092. This run measures both changes together.
  - The harness changed. 0000092 ran on `claude-opus-5-5` with one Bash call per tool use. This session runs `claude-opus-5-6` and batches shell calls in REPL scripts.
  - The meter counts from the Pipeline start, so it leaves out the resume checks before it.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: 0000097 stays open, because it serves no row. PR #58 took it off `main`, and the human keeps it as an uncommitted file. This run commits neither the entry nor its index line.
