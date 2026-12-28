# Build report - 0000100-message-times

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 73 | 0 |
| P1 Plan | 0 | primary | 1 | 61 | 0 |
| P2 Implement | 0 | primary | 3 | 192 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 60 | 0 |
| P4 Ship | 0 | primary | 0 | 3 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000100-message-times

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 2.

## Improvement suggestions

- P1: `consistency-check.mjs` found four criteria in one requirement. The light-discovery text can name the limit of three.
- P2: the boot rule passed the 4,100 character cap twice. The plan can note the room left in a capped file.
- P2: `docs-check.mjs ship` asked for the overview after the hook commit. The plan can list the overview for each hook change.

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
