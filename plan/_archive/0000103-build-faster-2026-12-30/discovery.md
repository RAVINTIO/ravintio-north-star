---
title: "Discovery - 0000103-build-faster"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000103-build-faster

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000102-ignore-harness-copies-2026-12-29` |
| Git pre-flight | `feat/0000103-build-faster starts at origin/main (PR #67)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.50.0`.
- The build logs of event-storming hold 190 runs. Implement took 40% of the active time, and Ship took 35%.
- In proximity chat, Ship took 37% of the active time and Implement took 29%.
- Rows 31 to 120 of event-storming were mostly tiny fixes. Each one ran five phases and its own PR.
- Four features in one PR took 2.1 hours there. The 11 before them took 9.6 hours. The sizes differ.
- The outer loop allows one feature at a time, and each feature has its own PR.
- A `Batched markers` finding stopped event-storming on 2026-12-27, although the code had passed CI.
- After a goal ends, the loop stops until the human writes the next one.
- Constraining ADRs: ADR-0058 keeps the loop going, and ADR-0072 sets the light run.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
