---
title: "Discovery - 0000117-no-clear-wait"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000117-no-clear-wait

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000116-remeasure-run-17-2026-12-31` |
| Git pre-flight | `feat/next-bundle starts at origin/main (PR #77) plus three record commits` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.59.0`.
- North-star Step 3 tells the agent to ask for `/clear` before a re-measure row. ADR-0057 and ADR-0058 set that stop.
- `orchestrator-context-hygiene.md` already says that the agent never asks for a clear. The two rules conflict.
- `token-meter.md` lines 23 and 26 ask for a start after `/clear`. ADR-0047 set that rule.
- `loop-continue.test.mjs` line 215 pins the stop.
- The run waited from 09:23 to 11:11 UTC on 2026-12-31 for `/clear` before row 58.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 stays open, because the human applies its `merge-guard` proposal.
