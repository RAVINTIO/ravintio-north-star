# Build report - 0000111-run-logs-and-drafts

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 134 | 0 |
| P1 Plan | 0 | primary | 0 | 10 | 0 |
| P2 Implement | 1 | primary | 9 | 582 | 1 |
| P3 Validate and Accept | 1 | primary | 5 | 347 | 0 |
| P4 Ship | 0 | primary | 0 | 1 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

## Parallelism

- P2 built U2 in one subagent while the lead built U3 and U4.
- P3 ran one subagent for the docs edit pass.

## Self-corrections

Self-corrections: 2.

- The architecture overview passed its word limit by 3 words. Avoidable with a size check before the edit.
- The version test failed in a consumer copy of the pack. Avoidable with the `isSourceRepo` helper from the start.

## Improvement suggestions

- P2: warn about a size cap before an edit. Row 54 covers this.
- P4: a check of each listed manifest would have found the old pack version in the first release. U5 adds it.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-001) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 1 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 3 | 1 |
| code | primary | 1 | 0 |
| docs | inline | 1 | 1 |
