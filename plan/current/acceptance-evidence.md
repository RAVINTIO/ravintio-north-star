# Acceptance evidence - 0000094-p0-fresh-facts

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 286 passed, 0 failed, 2 skipped (the `.claude` copy tests, no `.claude` folder in a clone) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs check`) | exit 0 |

Self-correction cycles: 4. See `plan/current/build-report.md`.

## Security

No critical or high finding. Overall risk: low. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 The reader | verified | `run-facts.mjs:65` |
| REQ-001 AC-2 The swaps | verified | `p0-draft.mjs:116`, and a row 44 dry run with 2 `Review:` lines against 9 stale facts in 0000092 |
| REQ-001 AC-3 No baseline file | verified | The earlier `p0-draft.test.mjs` cases pass unchanged |
| Fewer P0 responses in a live run | not-verifiable | Rows 44 and 45 measure it |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `docs/adr/0074-p0-fresh-facts.md` and `docs/architecture-overview.md`
- Mode: a fresh-context subagent at the primary tier, because the docs add 61 lines.
- Cycles: 1, with one edit that moved three facts into a list. The agent then named 0000089 in one ADR context sentence that the subagent flagged.
- Final `prose-check.mjs` exit code: 0.
