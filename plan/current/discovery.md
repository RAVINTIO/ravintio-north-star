---
title: "Discovery - 0000114-language-standards"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000114-language-standards

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000113-live-proof-2026-12-31` |
| Git pre-flight | `feat/0000114-language-standards holds origin/main (PR #74) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` and `ravintio-north-star/component.yml` read `0.56.0`.
- 30 files under `ravintio-north-star/standards/library-standards/` hold a `TODO` line and an override path only. They cover two files for each of 15 languages.
- The filled files, such as those for Go and Python, hold tables of preferred and avoided libraries. They cite no source.
- The implement and validate skills read `prefer-avoid.md` before a dependency choice, so an empty file gives the agent no guidance.
- Nightly run 52926636772 ran with `prove_failure`. The Windows and macOS jobs passed, the planned job failed, and `ci-lanes.mjs nightly` exited 1.
- Constraining rules: `_version-policy.md` sets the pinning rules.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
