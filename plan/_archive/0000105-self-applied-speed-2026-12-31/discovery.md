---
title: "Discovery - 0000105-self-applied-speed"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000105-self-applied-speed

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000103-build-faster-2026-12-30` |
| Git pre-flight | `feat/0000105-self-applied-speed holds origin/main (PR #69)` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.51.0`.
- ADR-0079 already ships the bundle rules, the goal queue, the lean records, `goal-next.mjs`, and `lead-time.mjs`.
- An update runs the old copy of `install-lifecycle.mjs` until the rerun of setup. A new step takes effect at once only in the install path.
- `goal-next.mjs` needs `## Next goals` after `## Goal`.
- The testing standard asks for a nightly run. No script measures the gain, and no template exists.
- North-star Step 5 leaves the records to the next bundle, but Step 6 opens a PR for records alone.
- `post-squash.mjs` needs a merged PR and an `active` roadmap row.
- The session hook runs `resume-detect.mjs`, which reads local files only. Nothing fetches.
- Bundle 0000103 built its units inline, so parallel subagents have no live proof.
- Constraining ADRs: ADR-0007 sets the merge shapes, and ADR-0025 sets the post-squash records.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: 0000104 is open, and this row serves it with a proposal.
