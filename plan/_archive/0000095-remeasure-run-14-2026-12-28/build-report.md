# Build report - 0000095-remeasure-run-14

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 64 | 0 |
| P1 Plan | 0 | primary | 0 | 25 | 0 |
| P2 Implement | 0 | primary | 0 | 35 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 37 | 0 |
| P4 Ship | 0 | primary | 0 | 19 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000095-remeasure-run-14

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

## Improvement suggestions

- P0: `p0-draft.mjs` left 10 stale facts, against 9 in 0000092. They were in the pre-flight, the comparability findings, the problem line, and the brief. The comparison runs and the P0 target were correct.
- P0: one drafted story line reached 26 words after an edit. The agent shortened it.
- P1: the branch-point row named an old commit again. The draft can take it from `git log`.
- P2: `build-log-mark.mjs` refused `Done` for the `none` docs unit, because the unit has no RED line. The log holds a plain line instead.
- P3: the drafted reports cited line 33 and 279 passed tests. The new line sits at line 34, and 286 tests passed.
- Meter: `token-meter.mjs` counts `<synthetic>` records with zero tokens as responses. Roadmap row 45 fixes it.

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
