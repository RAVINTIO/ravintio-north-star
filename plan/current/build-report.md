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
