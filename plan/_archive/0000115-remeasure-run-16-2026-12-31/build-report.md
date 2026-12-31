# Build report - 0000115-remeasure-run-16

**Run speed:** fast

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 52 | 0 |
| P1 Plan | 0 | primary | 0 | 11 | 0 |
| P2 Implement | 0 | primary | 0 | 45 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 56 | 0 |
| P4 Ship | 0 | primary | 0 | 19 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000115-remeasure-run-16

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `p0-draft.mjs` marked 10 gaps and listed 3 more lines to review. It also wrote that the repo has no instructions, but `pack-version.md` exists. No review line named that error.
- P1 and P3: the draft wrote a story map, a risk register, a glossary, and a verification report. A light run needs none of them, so the agent removed them.
- P3: the security draft cites a risk register that a light run does not write.
- P4: `ship-draft.mjs` copied the old push stop into the changelog and the build report. No review line named the `Deviations` or `Stops` text.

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
