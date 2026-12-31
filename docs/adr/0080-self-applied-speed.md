---
title: "ADR 0080: Self-applied build speed"
summary: "Setup completes the north star, a script measures CI lanes, records ride in feature PRs, and a session start checks the clone."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0080 - Self-applied build speed

**Skill:** plan
**Feature:** 0000105-self-applied-speed
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

Version 0.51.0 ships the build-speed rules. A product repo still needs a prompt from the human to adopt them. The human asked for the pack to apply them itself.

## Decision

1. The north star step runs on every setup run, not only in `--update`. An update from an older pack runs the old lifecycle script. Only its rerun of setup uses the new code.
2. Setup asks about `fast` only in a terminal. Without a terminal, it prints the offer, so an agent never agrees for the human.
3. `ci-lanes.mjs` estimates the saving from job start and end times. A kept job never moves earlier in the estimate, so the script understates the saving when a kept job waits for a moved one.
4. The script says to move jobs only when the saving is 3 minutes or more.
5. The last bundle writes the report and the `achieved` status in its own PR. The records that need the merge wait for the next bundle. After the human sets the status back to `active`, `resume-detect.mjs` names them.
6. The session hook runs `clone-check.mjs` once per session. The check fetches and prints warnings. It changes no branch and no work-tree file.
7. The `merge-guard` fix is a patch in backlog 0000104. The human applies it, because the agent does not loosen a guard on its own actions.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Put the north star step in `--update` only | A plain setup run stays the same | The first update from 0.51.0 skips it | The human would need a second update |
| Read the workflow file to find job dependencies | A more exact saving | It needs a YAML parser | The job times give a safe lower figure |
| Commit the last records on a waiting branch | The records exist at once | A branch with no PR gets lost | GitHub keeps the facts until the next bundle |
| Pull the clone forward at session start | No stale clone | It can disturb uncommitted work | The human ruled out any loss of work |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Setup, one session hook, the loop rules, three new scripts, and one template |

## Consequences

**Positive:**
- A product repo gets the build-speed rules from one update.
- Every PR ships a feature.

**Negative:**
- After the loop ends, the roadmap row of the last bundle reads `active` until the next bundle starts.
- A session start waits up to 6 seconds for the clone check.

## Related ADRs

- ADR-0079 - extends: the build-speed rules
- ADR-0025 - related-to: the post-squash records
- ADR-0007 - related-to: the allowed merge shapes
