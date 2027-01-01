---
title: "Discovery - 0000123-unattended-trial"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000123-unattended-trial

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000122-live-trial-2027-01-01` |
| Git pre-flight | `feat/0000123-unattended-trial holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.65.0`.
- Eleven unattended sessions each built a working first version. Seven merged, and four waited for the human after the code was ready.
- Three sessions committed the build report before P4 opened. `build-log-check.mjs` refuses that order, and only a rewrite of history repairs it. Two more sessions did rewrite commits.
- One session stopped after three review rounds, with one low finding on a sentence in a document.
- In each of the five trials that reached their goal, `main` still shows the last row as `active`.
- The prose hook refused the goal text of the human over one passive phrase.
- The CI workflow of a new repo runs the pack suite only. The first trial merged on a check that GitHub would not have run.
- `workflow-metrics.mjs` does not count a `Rework:` line with more than one word in its brackets.
- The human allowed more review rounds in D-002.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
