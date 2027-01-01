# Build report - 0000121-steering-and-digest

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 139 | 0 |
| P1 Plan | 0 | primary | 0 | 1 | 0 |
| P2 Implement | 0 | primary | 11 | 697 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 44 | 0 |
| P4 Ship | 0 | primary | 0 | 6 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000121-steering-and-digest

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 139 | 0 |
| P1 Plan | 0 | primary | 0 | 1 | 0 |
| P2 Implement | 0 | primary | 11 | 697 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 44 | 0 |
| P4 Ship | 0 | primary | 0 | 6 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- One subagent reviewed the diff in three rounds. The lead built row 63 inline, and drafted the stand-in of row 64 in the scratchpad while the reviewer worked.

## Self-corrections

Self-corrections: 2.

- The reviewer found 12 defects. Five of them could lose a note of the human.
- The overview passed its word limit, and the agent trimmed it.

## Improvement suggestions

- A parser for free text needs a test for each odd form before the first review.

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
| code | inline | 2 | 0 |
| docs | inline | 2 | 0 |
