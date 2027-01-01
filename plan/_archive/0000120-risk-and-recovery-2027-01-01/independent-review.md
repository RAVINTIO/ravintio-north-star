# Independent review - 0000120-risk-and-recovery

**Diff:** 3f17737e1c0ccf3685598912c99e7914d8c9d74f846c685ddb3a68870fd499c2
**Reviewer:** the same independent subagent, round 3
**Verdict:** clear

## Scope

The reviewer read the change from `d7e3f66` to `31ad7de` and reran the probes from rounds 1 and 2. `risk-rate.mjs rate` prints the same hash. In a clean clone, the suite ran 516 tests: 514 passed, 0 failed, and 2 skipped.

## Findings

Paths are under `ravintio-north-star/`.

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | high | `scripts/main-health.mjs` | A failed revert counted as inherited | With `--base`: `broken: tests`, exit 1 | fixed |
| F-02 | high | `scripts/risk-rate.mjs` | Test names hid workflows, migrations, and manifests | All three probe paths rate high | fixed |
| F-03 | high | `scripts/risk-rate.mjs`, `scripts/revert-merge.mjs` | Rails and Alembic migrations were missed | Both rate high. The revert refuses the Rails one, exit 2. | fixed |
| F-04 | high | `scripts/risk-rate.mjs` | Common sign-in, money, and delivery names rated medium | All the probe paths rate high | fixed |
| F-05 | high | `skills/ravintio-north-star/SKILL.md` | No gate ran after the archive | Step 5 runs it before the merge. It reads an archived review. | fixed |
| F-06 | medium | `scripts/risk-rate.mjs` | Moved code kept its clear review | The moved line makes the review stale, exit 1 | fixed |
| F-07 | medium | `scripts/risk-rate.mjs` | Cargo dependency bumps were ignored | The `serde` bump rates high | fixed |
| F-08 | medium | `scripts/risk-rate.mjs` | A skip with a reason was missed | `skip: "flaky"` rates high | fixed |
| F-09 | medium | `scripts/main-health.mjs` | Late jobs were missed | The late-job test passes, with a fake `gh` | fixed |
| F-10 | low | `scripts/run-archive.mjs` | The archive ignored gate exit 2, and no test proved a refusal | The refusal tests pass | fixed |
| F-11 | medium | `north-star-recovery.md` | A failed forward fix counted as inherited | The text now orders the same `--base`. The script then exits 1. | fixed |
| F-12 | low | `scripts/risk-rate.mjs` | Some added tests rated high | Both probe test files rate low. `src/hooks/useCart.ts` still rates high. | fixed |
| F-13 | low | `scripts/run-archive.mjs` | A repo with no remote could not archive | The new test archives with `Risk: not rated.` A repo with `origin` but no `origin/main` still refuses. | fixed |
| F-14 | low | `scripts/risk-rate.mjs` | Go's `Skipf` and `SkipNow` were missed | The probe rates high | fixed |
| F-15 | low | `scripts/risk-rate.mjs` | A merge of `origin/main` that moves lines makes a review stale | The gate exits 1. This fails safe, and the review steps now state it. | accepted |
| F-16 | low | `scripts/risk-rate.mjs` | `diff.noprefix` crashed the script | It rates high, with the same hash as under `diff.mnemonicPrefix` | fixed |

## New defects in the fix commit

The reviewer found none. It checked these points:

- **Test-name exemption:** it covers JavaScript and TypeScript names only. `9_drop_test.sql` and `e2e-test.yml` still rate high.
- **Weaker tests:** the exemption does not touch the check for skips and dropped assertions.

## Not proven

- **Late jobs:** no probe ran against live GitHub, so the real timing of late jobs is unproven.

The reviewer changed nothing in the repo.
