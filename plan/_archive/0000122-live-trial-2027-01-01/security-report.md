---
title: "Security Report - live-trial"
summary: "Findings of the diff review for this bundle."
---
# Security Report - live-trial

**Feature:** 0000122-live-trial
**Version:** 0.65.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | medium | oversight | `trial.mjs` | A judge that passes a bad run would close the goal too early. The review found several ways to do so | Each way has a test. A drop in a file type that the judge does not read can still pass | accepted |
| S-002 | low | isolation | `trial.mjs` | The trial folder is not a sandbox. The session runs under the account of the human | The kit prints the command, and the human decides on the run | accepted |
| S-003 | low | data-exposure | `trial-gh.mjs` | A global Git rule could send the sample push to GitHub | The remote is a local path | mitigated |

The bundle adds no dependency. The kit contacts no network, and it never starts a session itself.
