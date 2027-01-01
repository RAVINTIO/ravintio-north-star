# Build report - 0000120-risk-and-recovery

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 94 | 0 |
| P1 Plan | 0 | primary | 0 | 1 | 0 |
| P2 Implement | 0 | primary | 17 | 1034 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 42 | 0 |
| P4 Ship | 0 | primary | 0 | 9 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000120-risk-and-recovery

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 94 | 0 |
| P1 Plan | 0 | primary | 0 | 1 | 0 |
| P2 Implement | 0 | primary | 17 | 1034 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 42 | 0 |
| P4 Ship | 0 | primary | 0 | 9 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- One subagent reviewed the diff in three rounds. The lead did the rest inline.

## Self-corrections

Self-corrections: 2.

- The reviewer found 16 defects in the scripts and the rules. The agent fixed 15 and stated the last one.
- A log line with a passive phrase did not land, and the agent wrote it again.

## Improvement suggestions

- `build-log-phase.mjs line` refuses a passive phrase with exit 2. A caller that ignores the exit code loses the line.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 0 | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 1 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 2 | 0 |
| docs | inline | 2 | 0 |
