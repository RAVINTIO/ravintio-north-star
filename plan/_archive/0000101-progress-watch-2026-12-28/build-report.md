# Build report - 0000101-progress-watch

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 152 | 0 |
| P1 Plan | 0 | primary | 0 | 7 | 0 |
| P2 Implement | 0 | primary | 1 | 86 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 49 | 0 |
| P4 Ship | 0 | primary | 0 | 3 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000101-progress-watch

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

## Improvement suggestions

- P2: the overview hit its 800 word cap in two runs in a row. A trim of the script paragraph would leave room.
- P3: a live check of the pull request events needs a PR, so it runs after the evidence lands.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 0 | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 1 | 0 |
