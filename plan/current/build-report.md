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
