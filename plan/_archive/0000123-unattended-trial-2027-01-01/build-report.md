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

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-003) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 3 | 0 |
| docs | inline | 1 | 0 |
| unclassified | unclassified | 0 | 1 |
