# Build report - 0000105-self-applied-speed

## Parallelism

- P2 ran one batch of four parallel subagents on the shared branch. They built REQ-001, REQ-002, REQ-004, and REQ-005 between 06:31 and 06:37 UTC.
- The four subagents took 197, 248, 214, and 383 seconds, which is 1,042 seconds in sum. The batch took about 386 seconds from the launch to the last report.
- The lead built REQ-003 and the living docs inline in the same time.
- No clash occurred. Each subagent wrote only its own files, and the lead made one commit per feature.
- P3 ran one subagent for the docs edit pass.

## Self-corrections

Self-corrections: 4.

- Three requirements held four criteria against a cap of three. Avoidable.
- The skill bodies passed their size cap. Avoidable with a size check before the edit.
- The architecture overview passed its word limit. Avoidable in the same way.
- One test read Step 6 for text that moved to a reference file.

## Improvement suggestions

- P1: print the criteria cap in the requirement template.
- P2: let a subagent log its own RED and GREEN times. The lead logged both after its review, so the markers sit a second apart.

## Stops

Stops: none

## Inherited failures

Inherited failures: none
