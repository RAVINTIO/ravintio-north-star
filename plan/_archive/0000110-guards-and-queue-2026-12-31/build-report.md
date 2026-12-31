# Build report - 0000110-guards-and-queue

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 4 | 244 | 0 |
| P1 Plan | 0 | primary | 0 | 11 | 0 |
| P2 Implement | 0 | primary | 4 | 258 | 0 |
| P3 Validate and Accept | 1 | primary | 1 | 118 | 0 |
| P4 Ship | 0 | primary | 0 | 0 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000110-guards-and-queue

## Parallelism

- P2 ran the four units inline. Each one changes one or two small files, so the fast batch of subagents did not run.
- P3 ran one subagent for the docs edit pass.

## Self-corrections

Self-corrections: 2.

- The first word scan in the `merge-guard` patch tripped on a `git log` option that ends in `pr`. A new test caught it.
- The architecture overview passed its word limit. Avoidable with a size check before the edit.

## Improvement suggestions

- P1: `reserve-id.mjs` can check the counter against the last ADR file. The counter read `0063` while the last ADR was 0080.
- P2: warn about a size cap before an edit. Row 54 covers this.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-001) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 4 | 1 |
| docs | inline | 1 | 1 |
| unclassified | unclassified | 1 | 0 |
