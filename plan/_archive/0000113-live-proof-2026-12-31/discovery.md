---
title: "Discovery - 0000113-live-proof"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000113-live-proof

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000112-earlier-checks-2026-12-31` |
| Git pre-flight | `feat/0000113-live-proof holds origin/main (PR #73) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` and `ravintio-north-star/component.yml` read `0.55.0`.
- `setup.ps1 --update` ran in this pass, under PowerShell 7.7.1 on macOS in a scratch repo:
  - It moved the pack from 0.18.0 to 0.55.0 and committed the pack files.
  - It added `## Next goals` to `plan/north-star.md` and left the speed alone.
  - The doctor then found no problems.
  - No test covers this path, and nothing has run it on Windows.
- This repo has no `.github/workflows/nightly.yml`, so no nightly run exists. GitHub accepts `workflow_dispatch` only for a workflow on the default branch.
- `lead-time.mjs --since 2026-12-31` prints 12, 19, and 20 minutes for rows 52, 53, and 54.
- Rows 57 and 58 hold the two re-measure runs of this goal.
- Constraining ADRs: ADR-0080 sets the nightly lane, and ADR-0064 lets source-repo tests skip in a consumer repo.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
