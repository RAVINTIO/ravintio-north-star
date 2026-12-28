# Build report - 0000095-remeasure-run-14

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

## Improvement suggestions

- P0: `p0-draft.mjs` left 8 stale facts, against 9 in 0000092. They were in the pre-flight, the comparability findings, the problem line, and the brief. The comparison runs and the P0 target were correct.
- P0: one drafted story line reached 26 words after an edit. The agent shortened it.
- P1: the branch-point row named an old commit again. The draft can take it from `git log`.
- P2: `build-log-mark.mjs` refused `Done` for the `none` docs unit, because the unit has no RED line. The log holds a plain line instead.
- P3: the drafted reports cited line 33 and 279 passed tests. The new line sits at line 34, and 286 tests passed.
- Meter: `token-meter.mjs` counts `<synthetic>` records with zero tokens as responses. Roadmap row 45 fixes it.

## Stops

Stops: none

## Inherited failures

Inherited failures: none
