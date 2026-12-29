# Acceptance evidence - 0000102-ignore-harness-copies

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 308 passed, 0 failed, 2 skipped (the two `.claude` copy tests, no `.claude` folder in a clone) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |
| Local copy diff | no difference between the pack skills and `.claude/skills/` |

Self-correction cycles: 0.

## Security

No critical or high finding. Overall risk: low. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 Harness copies | verified | `ravintio-north-star/tests/housekeeping.test.mjs:102` and `:115` pass. After setup in a repo with no `.gitignore`, git ignored `.claude/` and `CLAUDE.md`. Only the test covers the other harnesses |
| REQ-001 AC-2 Shared files | verified | `ravintio-north-star/tests/housekeeping.test.mjs:102` passes. After the same setup, git offered `.claudeignore` and `plan/` for a commit |
| REQ-001 AC-3 An existing file | verified | `ravintio-north-star/tests/housekeeping.test.mjs:120` passes. Setup in a repo with its own `.gitignore` added four run-file lines and no harness line |
| NFR-001 No tracked match | verified | `git ls-files -ci --exclude-standard` prints nothing |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `pipeline-reference.md`, `docs/decisions-index.md`
- Mode: inline, because the docs change under 30 lines (ADR-0054).
- Cycles: 1
- Final `prose-check.mjs` exit code: 0.
