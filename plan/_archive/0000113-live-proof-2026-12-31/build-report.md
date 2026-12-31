# Build report - 0000113-live-proof

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 139 | 0 |
| P1 Plan | 0 | primary | 0 | 14 | 0 |
| P2 Implement | 0 | primary | 2 | 144 | 0 |
| P3 Validate and Accept | 1 | primary | 0 | 49 | 0 |
| P4 Ship | 0 | primary | 0 | 1 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- P2 built three small units inline, so it used no subagent.
- P3 ran one subagent for the docs edit pass while the lead wrote the security report.

## Self-corrections

Self-corrections: 1.

- The overview reached 767 words, over the 760-word target. The size script showed it before the suite ran.

## Improvement suggestions

- P1: plan a trim when an edit adds text to a doc with under 6% room.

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
| config | inline | 1 | 0 |
| docs | inline | 1 | 1 |
| test | inline | 1 | 0 |
