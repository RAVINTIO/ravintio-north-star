---
title: "Discovery - 0000121-steering-and-digest"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000121-steering-and-digest

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000120-risk-and-recovery-2027-01-01` |
| Git pre-flight | `feat/0000121-steering-and-digest holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.63.0`.
- The human can steer only in chat. A chat message breaks into the work, and no record shows what the agent did with it.
- The opening brief names no way to change course later.
- The state of a run sits in the roadmap, the changelog, the ADRs, the archives, and `plan/decisions.md`. No command joins them.
- `prose-check.mjs` reads each Markdown file in `plan/`, so a passive phrase from the human in `plan/decisions.md` would block a commit.
- Constraining ADRs: ADR-0088 sets the outcomes, ADR-0089 sets the questions, and ADR-0090 sets the reviews.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
