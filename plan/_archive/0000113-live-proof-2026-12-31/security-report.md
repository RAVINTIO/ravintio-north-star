---
title: "Security Report - live-proof"
summary: "Findings of the diff review for the live proof bundle."
---
# Security Report - live-proof

**Feature:** 0000113-live-proof
**Version:** 0.56.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | permissions | `nightly.yml` | The workflow has `contents: read` only, uses no secret, and keeps no checkout credential. A test checks this | None | mitigated |
| S-002 | informational | supply chain | `nightly.yml` | The one action is pinned to the same commit as the PR workflow | None | mitigated |
| S-003 | informational | input handling | `nightly.yml` | `prove_failure` is a boolean, and no shell line reads it. Only people with write access can start the workflow by hand | None | mitigated |
| S-004 | low | command use | `setup-ps1-update.test.mjs` | The test runs setup from the pack in a temporary repo and removes the repo afterwards. It passes an argument array and no shell | None | accepted |

The bundle adds no dependency. The workflow downloads the repo and the pinned action only.
