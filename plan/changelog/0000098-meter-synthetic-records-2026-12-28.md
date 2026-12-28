# Changelog (0000098-meter-synthetic-records, 28 Dec 2026)

**Feature:** Meter synthetic records
**Version:** 0.46.0
**PR:** [#60](https://github.com/RAVINTIO/ravintio-north-star/pull/60). The north-star skill sets the link in its post-merge commit

## What changed

- `token-meter.mjs` skips each zero-token record with the model `<synthetic>`. The token sums don't change.
- `plan/token-baseline.md` and `plan/north-star-report.md` hold the 0000095 re-measure.

## Why

The harness writes one synthetic record per tool call inside a script. The meter counted 119 of them as responses, so it printed 129 responses for 0000095 instead of 10. ADR-0075 records the choice.

## Deviations

None

## Validation results

- Full suite in a clean clone: 287 passed, 0 failed, 2 skipped.
- The meter prints the same numbers as before for 0000092.
- A subagent ran the docs edit pass over 49 added lines and made 5 suggestions. The agent applied each one.

## Skipped phases

None
