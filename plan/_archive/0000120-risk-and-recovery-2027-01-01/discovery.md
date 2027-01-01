---
title: "Discovery - 0000120-risk-and-recovery"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000120-risk-and-recovery

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000119-decision-queue-2027-01-01` |
| Git pre-flight | `feat/0000120-risk-and-recovery holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.62.0`.
- P3 reviews each diff in the context that wrote it, whatever the diff touches.
- In 0000119 a fresh reviewer found 7 defects that the lead had missed.
- The loop never reads the checks of `main` after a merge. CI runs on each push to `main`, so the result is there.
- No rule says how to take a broken merge back. A plain revert would also remove the archive and the roadmap row.
- `ci-wait.mjs checks` reads the check runs of one commit and does not compare it with the commit before.
- Constraining ADRs: ADR-0007 sets the merge, ADR-0008 sets the branches, and ADR-0080 sets the record order.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
