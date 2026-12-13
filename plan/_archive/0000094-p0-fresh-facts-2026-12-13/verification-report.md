# Verification Report - 0000094-p0-fresh-facts

## Setup

- No service to start. The agent ran `p0-draft.test.mjs`, drafted row 44 from 0000092 on a copy of the repo, and ran the suite in a clean clone.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 The reader | Test run | verified | `run-facts.mjs:65` defines `remeasures`. `p0-draft.test.mjs:225` passes with four sections and a missing file |
| REQ-001 AC-2 The swaps | Test run, dry run | verified | `p0-draft.mjs:116` holds the swaps. `p0-draft.test.mjs:240` passes for P0 and P1. The row 44 dry run named 0000089 and 0000092, their means, and 16 P0 responses |
| REQ-001 AC-3 No baseline file | Clean-clone suite | verified | The earlier `p0-draft.test.mjs` cases pass unchanged. 286 passed, 0 failed, 2 skipped |
| NFR-001 Compatibility | Test run | verified | The ten earlier cases hold no `plan/token-baseline.md` and pass |
| Fewer P0 responses in a live run | not-verifiable | not-verifiable | Rows 44 and 45 measure it |
