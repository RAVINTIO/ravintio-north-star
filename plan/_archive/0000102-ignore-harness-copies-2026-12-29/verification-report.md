# Verification Report - 0000102-ignore-harness-copies

## Setup

- No service to start. The agent ran the suite in a clean clone, and ran `setup.sh claude-code` in two fixture repos. The agent did not run `setup.ps1`.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Harness copies | Test and a live setup | verified | `ravintio-north-star/tests/housekeeping.test.mjs:102` and `:115` pass. After setup in a repo with no `.gitignore`, git ignored `.claude/` and `CLAUDE.md`. Only the test covers the other harnesses |
| REQ-001 AC-2 Shared files | Test and a live setup | verified | `ravintio-north-star/tests/housekeeping.test.mjs:102` passes. After the same setup, git offered `.claudeignore` and `plan/` for a commit |
| REQ-001 AC-3 An existing file | Test and a live setup | verified | `ravintio-north-star/tests/housekeeping.test.mjs:120` passes. Setup in a repo with its own `.gitignore` added four run-file lines and no harness line |
| NFR-001 No tracked match | Command | verified | `git ls-files -ci --exclude-standard` prints nothing |
