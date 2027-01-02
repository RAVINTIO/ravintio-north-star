---
title: "Discovery - 0000104-merge-guard-reads"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000104-merge-guard-reads

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000123-unattended-trial-2027-01-01` |
| Git pre-flight | `feat/0000104-merge-guard-reads holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.66.0`.
- The human applied the patch of backlog 0000104 on 2027-01-02. All 244 hook tests passed on that run.
- The live hook matches the copy in the pack. The commit `3ef188f` holds the patch and its tests.
- `merge-guard` refused harmless reads in six of the eleven trials.
- `hook-enforcement.md` and the pack `README.md` still say that the hook blocks every other command.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: this run takes 0000104, the only open entry.
