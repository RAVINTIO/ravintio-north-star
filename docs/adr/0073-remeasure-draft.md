---
title: "ADR 0073: Re-measure draft"
summary: "One script writes the re-measure record, the report update, and the loop-end PR body from the meter output."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0073 - Re-measure draft

**Skill:** plan
**Feature:** 0000093-loop-tail-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-13

## Context

In 0000092, the loop tail after the final merge took 22 responses and 2,269,940 tokens. That is 43% of the run with the tail. The agent wrote three records by hand from the meter output:

- the `## Re-measure:` section in `plan/token-baseline.md`
- the shipped row, the measurement row, and the results bullets in `plan/north-star-report.md`
- the loop-end PR body

Each number in those records comes from the meter, the baseline, or an earlier record. The comparison table in 0000092 held 8 earlier runs and 18 columns.

## Decision

1. `ravintio-north-star/scripts/remeasure-draft.mjs {feature-id} --pr {n} --body {file}` writes all three records in one call.
2. It runs `token-meter.mjs --json` on the newest archived build log of the feature, without and with `--until now`.
3. The record compares with the baseline and the last two re-measure sections. The last two show the spread, and earlier sections keep the full history.
4. The drafted notes hold the change in the mean and the response count per phase against the last re-measure. The script prints a `Review:` line for the run context, which the agent adds by hand.
5. The script refuses with exit 2 and writes no file when a source is missing or the section exists.
6. The step lives in `north-star-files.md`, because the skill bodies have 9 characters of headroom.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Keep all earlier clean runs in the comparison | The table shows every trend | The table grows by two columns per run, and the agent checks each | Earlier sections already hold the history |
| Add `--record` to `token-meter.mjs` | One script | The meter stays a read-only counter under ADR-0036 | The meter writes no file |
| Write the run context notes from the build log | No `Review:` line | The context needs judgement, such as stale facts or a blocked hook | A script cannot judge the cause |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One script, one test, and one reference |

## Consequences

**Positive:**
- The loop tail writes its three records in one response, and the agent checks them in place.

**Negative:**
- The script parses two table shapes, so a change to either needs a change to the script.

## Related ADRs

- ADR-0036 sets the meter. ADR-0056 adds `--until`.
- ADR-0039 and ADR-0044 set the re-measure section.
- ADR-0065 and ADR-0066 set the draft scripts and `run-facts.mjs`.
