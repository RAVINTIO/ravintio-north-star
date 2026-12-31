---
title: "ADR 0084: Live proof"
summary: "This repo runs its own nightly workflow for Windows and macOS, and a manual start can fail one job on purpose."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0084 - Live proof

**Skill:** plan
**Feature:** 0000113-live-proof
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

`setup.ps1 --update` and the nightly lane shipped in 0.52.0 with no real run. The pack suite runs on Linux in CI, so no job covers PowerShell on Windows. GitHub starts a workflow by hand only when its file is on the default branch.

## Decision

1. A pack test runs `setup.ps1 --update` and the doctor in a temporary repo. It skips where PowerShell 7 is missing.
2. This repo gets `.github/workflows/nightly.yml`. It runs that test on Windows and the whole suite on macOS.
3. The workflow starts on a schedule or by hand, never on a push or a pull request.
4. A manual start takes `prove_failure`, which fails one job on purpose.
5. The next bundle records the real runs, which start only after the merge.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Prove the lane in a scratch GitHub repo | No file in this repo | It needs a new public or private repo | The proof would not cover this repo |
| Add Windows and macOS jobs to each PR | An earlier warning | Each PR waits longer | The goal keeps PR checks lean |
| Break a real test to show the failure path | No extra input | `main` holds a broken test for a while | An input does the same with no risk |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two new tests |

## Consequences

**Positive:**
- A fault on Windows or macOS shows within a day.

**Negative:**
- A nightly failure needs a fix in the next bundle, even when no PR caused it.

## Related ADRs

- ADR-0080 - extends: the nightly lane
- ADR-0064 - related-to: tests that skip in a consumer repo
