---
title: "Discovery - 0000119-decision-queue"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000119-decision-queue

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000118-goal-contract-2027-01-01` |
| Git pre-flight | `feat/0000119-decision-queue holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.61.0`.
- Every exception stop ends the loop, also when it concerns one roadmap row only.
- The roadmap has no status for a row that waits, and no script knows which row depends on another.
- `loop-continue.mjs` lets any `Blocked:` line end the turn, also when another row is free.
- The merge records of the previous bundle sit on the branch of the current one. A new branch from `origin/main` would lose them.
- Park moves a feature off its branch, but it needs the human to merge a PR.
- Constraining ADRs: ADR-0009 sets the stops, ADR-0058 sets the hook, and ADR-0080 sets the record order.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
