# Build report - 0000112-earlier-checks

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 115 | 0 |
| P1 Plan | 0 | primary | 0 | 23 | 0 |
| P2 Implement | 2 | primary | 6 | 416 | 1 |
| P3 Validate and Accept | 1 | primary | 9 | 580 | 0 |
| P4 Ship | 0 | primary | 0 | 8 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- P2 built U2 and U5 in two subagents while the lead built U1, U3, U4, and U6.
- P3 ran one subagent for the docs edit pass while the lead wrote the security report.

## Self-corrections

Self-corrections: 1.

- The trim dropped the order of the branch-point reread in the plan skill. Avoidable with a comparison of removed and added lines in U2.

## Improvement suggestions

- P2: give an id to each rule that has none before a trim, so that the suite can check it.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-002) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 2 | 0 |
| code | primary | 2 | 1 |
| docs | inline | 2 | 0 |
