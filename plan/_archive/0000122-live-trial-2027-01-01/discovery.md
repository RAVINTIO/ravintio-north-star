---
title: "Discovery - 0000122-live-trial"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000122-live-trial

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000121-steering-and-digest-2027-01-01` |
| Git pre-flight | `feat/0000122-live-trial holds origin/main plus the newest merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.64.0`.
- The harness refused to start a second Claude Code session with no human and its own budget. The agent did not start it another way.
- The agent ran the loop by hand in a scratch repo in its place, up to a green PR on a local stand-in for GitHub.
- Setup creates `plan/current/`, and `run-start.mjs` refuses a repo that holds it. So the first row of every new repo fails.
- The first push of a new repo prints two git errors from the `pre-push` hook, because `origin/main` does not exist yet.
- `ship-draft.mjs` adds the feature id to a title that already starts with it.
- `merge-guard` refused the merge in the scratch repo, so no test has run the merge of the stand-in.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
