# Build report - 0000123-unattended-trial

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 51 | 0 |
| P1 Plan | 0 | primary | 0 | 55 | 0 |
| P2 Implement | 0 | primary | 11 | 679 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 50 | 0 |
| P4 Ship | 0 | primary | 0 | 17 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- One subagent reviewed the diff in four rounds. The lead built the row inline.

## Self-corrections

Self-corrections: 4.

- P1 closed before its commit, because one passive phrase blocked that commit.
- The independent review found four medium defects, two of them in the new CI check.
- The first real run of `achieve` wrote a line that broke the prose rule. The agent undid the archive before any commit, and fixed the line.
- That fix then claimed a pass that an outcome for the human does not have. Round 3 found it.

## Improvement suggestions

- Trials against real GitHub, and with more than one row, would show what these did not.
- A backlog entry can cover the two odd workflows that `product-ci.mjs` reads wrongly.

## Stops

Stops: none

## Inherited failures

Inherited failures: none
