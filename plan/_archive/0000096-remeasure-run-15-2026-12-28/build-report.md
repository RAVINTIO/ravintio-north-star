# Build report - 0000096-remeasure-run-15

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 49 | 0 |
| P1 Plan | 0 | primary | 0 | 24 | 0 |
| P2 Implement | 0 | primary | 0 | 45 | 0 |
| P3 Validate and Accept | 0 | primary | 205 | 12345 | 0 |
| P4 Ship | 0 | primary | 0 | 21 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000096-remeasure-run-15

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

## Improvement suggestions

- P0: `p0-draft.mjs` left 11 stale lines, against 10 in 0000095. They were in the comparability findings, the backlog line, the problem line, the risks, and the brief.
- P0: one new discovery line held a passive phrase. The commit hook rejected three commits until the agent changed the line.
- P1: the branch-point row named an old commit again, and the draft kept a closed risk.
- P3: GitHub rejected a push over email privacy. A check of the commit email at the run start can find this before P3.

## Stops

- P3: the push failed with GH007. The human chose the `noreply` address, and the agent rewrote five unpushed commits. The wait lasted from 02:15 to 05:40 UTC.

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 0 | 2 | ok |
| `Blocked:` stops | 1 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| content | inline | 1 | 0 |
