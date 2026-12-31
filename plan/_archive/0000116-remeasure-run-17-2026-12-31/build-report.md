# Build report - 0000116-remeasure-run-17

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 33 | 0 |
| P1 Plan | 0 | primary | 0 | 11 | 0 |
| P2 Implement | 0 | primary | 0 | 50 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 52 | 0 |
| P4 Ship | 0 | primary | 0 | 29 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000116-remeasure-run-17

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `p0-draft.mjs` marked 6 gaps. It also changed `AC-3` to `AC-5` in the design, and no review line named that error.
- P0: the draft gave 0000115 the `standard` speed of an older run. A review line named the sentence, but not the wrong value.
- P4: `ship-draft.mjs` copied the sentence that calls the run the first of the pair. No review line named it.

## Stops

None.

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
