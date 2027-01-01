# Build report - 0000122-live-trial

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 9 | 585 | 0 |
| P1 Plan | 0 | primary | 0 | 52 | 0 |
| P2 Implement | 0 | primary | 340 | 20424 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 47 | 0 |
| P4 Ship | 0 | primary | 0 | 8 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- One subagent reviewed the diff in four rounds. The lead built the row inline. Up to five unattended trial sessions ran while the row waited.

## Self-corrections

Self-corrections: 2.

- P1 opened before the design commit, because one long sentence blocked that commit.
- The independent review found 11 defects in the kit.

## Improvement suggestions

- A review that has only low findings left needs one more round, not a stop. Row 65 covers it.
- The first version of a judge needs a bad run for each point before the review starts.

## Stops

Stops: none

## Inherited failures

Inherited failures: none
