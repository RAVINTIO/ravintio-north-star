# Build report - 0000094-p0-fresh-facts

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 74 | 0 |
| P1 Plan | 0 | primary | 0 | 50 | 0 |
| P2 Implement | 0 | primary | 3 | 193 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 77 | 0 |
| P4 Ship | 0 | primary | 0 | 22 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000094-p0-fresh-facts

## Parallelism

- Every unit ran inline. The P0 baseline suite ran in the background. The P3 docs edit pass ran in one subagent while the agent wrote two reports.

## Self-corrections

Self-corrections: 5.

- P0: the prose check after write flagged a 26-word user story in the design. The agent shortened it. Avoidable.
- P1: the prose check flagged a blocklist word in ADR-0074 and broke the commit chain after the P1 close. The agent fixed the word and committed the P1 artifacts in P2. Avoidable with the check before the phase change.
- P2: the test caught a lone-mention swap inside a mixed id list. The agent put each list behind a placeholder.
- P2: the dry run on row 44 swapped the 0000066 and 0000067 list. The agent limited list swaps to lists that hold the like run's comparison run.
- P2: `build-log-phase.mjs line` refused a 28-word line. The agent split it. Avoidable.

## Improvement suggestions

- P1: run the phase change in a call after the commit. A failed check then cannot leave a phase closed with its artifacts unstaged.
- P2: a dry run on a copy of the real archive found a defect the fixture missed. A later draft change could keep that dry run as a test fixture.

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
| content | inline | 2 | 0 |
