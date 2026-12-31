---
title: "Acceptance evidence - 0000113-live-proof"
summary: "Checks and the outcome of each criterion."
---
# Acceptance evidence - 0000113-live-proof

## Checks

| Check | Result |
|-------|--------|
| Full suite, clean clone | 440 passed, 0 failed, 2 skipped |
| Full suite, working tree | 442 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed |
| Local copy diff | no difference between the pack skills and `.claude/` |
| Lint, typecheck, build | not applicable, the pack has none |

## Criteria

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Update | verified on macOS | `ravintio-north-star/tests/setup-ps1-update.test.mjs:14`, and a direct update from 0.18.0 to 0.55.0 in a scratch repo under PowerShell 7.7.1 |
| REQ-001 AC-2 Healthy install | verified on macOS | The same test, and a direct `--doctor` run that found no problems |
| REQ-002 AC-1 Triggers | verified | `ravintio-north-star/tests/nightly-lane.test.mjs:10` |
| REQ-002 AC-2 Failure path | not-verifiable | GitHub starts the workflow by hand only from `main`, so the real run needs the merge. `ravintio-north-star/tests/nightly-lane.test.mjs:29` checks the file |
| REQ-002 AC-3 Pass path | not-verifiable | The same reason. The Windows job has not run yet |
| REQ-003 AC-1 Record | verified | `plan/north-star-report.md:108`, from a direct `lead-time.mjs` run |

## Docs edit pass

- Cycles: 1, in one subagent. It cleared up two sentences.
- `prose-check.mjs check` and `docs-check.mjs check` both exit 0.
