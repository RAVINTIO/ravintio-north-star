# Build report - 0000114-language-standards

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 78 | 0 |
| P1 Plan | 0 | primary | 0 | 3 | 0 |
| P2 Implement | 5 | primary | 6 | 380 | 1 |
| P3 Validate and Accept | 2 | primary | 6 | 368 | 1 |
| P4 Ship | 0 | primary | 0 | 1 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- P2 ran five subagents in one batch, with three languages each. They wrote to one branch with no clash.
- P3 ran two subagents that checked the claims and edited the docs.

## Self-corrections

Self-corrections: 1.

- The second reader corrected 9 of 212 claims. A main-branch page misled one of them, because it described an unreleased flag.

## Improvement suggestions

- P2: when a claim names a flag, read the page of the latest release and not the main branch.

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
| content | primary | 5 | 0 |
| docs | inline | 1 | 0 |
| test | inline | 1 | 0 |
