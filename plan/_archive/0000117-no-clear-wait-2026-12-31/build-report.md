# Build report - 0000117-no-clear-wait

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 47 | 0 |
| P1 Plan | 0 | primary | 0 | 26 | 0 |
| P2 Implement | 0 | primary | 1 | 102 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 64 | 0 |
| P4 Ship | 0 | primary | 0 | 7 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000117-no-clear-wait

## Parallelism

- Both units ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

- The overview reached 768 words, over the 760-word target. The suite caught it, and the agent shortened the paragraph.

## Improvement suggestions

- P1: `run-start.mjs` prints no `Size:` line for the overview at 760 words, but one more word fails the suite. The warning should start before the test limit.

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
| content | inline | 1 | 0 |
| docs | inline | 1 | 0 |
