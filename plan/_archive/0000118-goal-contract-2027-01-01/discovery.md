---
title: "Discovery - 0000118-goal-contract"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000118-goal-contract

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000117-no-clear-wait-2026-12-31` |
| Git pre-flight | `feat/next-bundle holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.60.0`.
- The loop skill sets `status: achieved` when no planned or active row remains. No step checks the goal.
- A roadmap row holds free text in its Outcome cell, so no script can tell which goal it serves.
- `p0-draft.mjs` reads the 3 in `AC-3` as a P0 response count, because its pattern allows a hyphen before the number.
- `p0-draft.mjs` keeps a sentence that compares two run speeds after it swaps the run ids.
- `ship-draft.mjs` keeps the sentence "This run is the first of the pair".
- `size-caps.mjs` warns below 5% room. The overview sat at exactly 5%, so it gave no warning.
- Constraining ADRs: ADR-0010 sets the loop end, and ADR-0082 sets the draft gaps.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
