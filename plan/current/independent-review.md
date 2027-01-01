# Independent review - 0000123-unattended-trial

**Diff:** ab4b68520a95080fee8c740f5e983efb81ca259f17baf10828c0242c998b0756
**Reviewer:** the same subagent, round 2
**Verdict:** clear

## Scope

The reviewer read the diff from `361fc25` to `cbef84c`, and `risk-rate.mjs rate` printed the same hash. It reran the round 1 probes and ran nine new workflow cases. In a scratch clone, the full suite gave 549 passes, 0 failures, and 2 skips. `docs-check.mjs check` and `prose-check.mjs check` pass.

Paths below are relative to `ravintio-north-star/`. The proof repos are in `/private/tmp/claude-501/s/463020345656/scratchpad/rev65`.

## Findings

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | medium | `scripts/product-ci.mjs:35` | The check ignored a named step with `run: \|` in `ravintio.yml` | Repo `a2` now exits 0 | fixed |
| F-02 | medium | `scripts/product-ci.mjs:47` | A nightly workflow satisfied the check | Repo `b` now exits 1. `pull_request_target` alone exits 1 too. | fixed |
| F-03 | medium | `scripts/risk-rate.mjs:40` | A change to a new check skipped the independent review | Edits to `phase-commit-check.mjs`, `product-ci.mjs`, and `build-log-check.mjs` each rate `high` | fixed |
| F-04 | low | `hooks/enforcement/prose-on-write.mjs:25`, `scripts/prose-check.mjs:40` | Lines that the agent writes in `plan/north-star.md` get no style check | Round 1 probe, and the code is unchanged | accepted |
| F-05 | low | `scripts/prose-check.mjs:172` | `--files` bypassed the skip | The three files of the human exit 0, also with `./`. A passive line in `docs/architecture-overview.md` still exits 1. | fixed |
| F-06 | low | `scripts/product-ci.mjs:53` | The check refuses a workflow with `push` and `branches: ["**"]` or `["feat/**"]`, though it runs on the feature branch | Both cases exit 1 | accepted |
| F-07 | low | `scripts/product-ci.mjs:52` | The check accepts `on: workflow_dispatch # not pull_request`, and `pull_request` with `types: [closed]`. Neither tests an open PR. | Both cases exit 0 | accepted |

### Reasons for the accepted findings

- **F-04:** The skip affects prose style only, and REQ-004 asks for it. It opens no path to code, a merge, or a review verdict. The reviewer accepts it on those grounds, and not on the approval.
- **F-04, approval not confirmed:** ADR-0093 says that the human saw this fix and told the agent to go ahead. The reviewer found no record of that in the repo. `plan/trials/2027-01-01-languages.md:36` names the defect, but holds no answer. Put the skip in front of the human in the PR body, and quote their reply there.
- **F-06:** The check fails on the safe side. Its message names the fix, which is a `pull_request` trigger.
- **F-07:** Both cases need an unusual workflow. ADR-0093 already states that the script can't tell what a job tests. A backlog entry can cover F-06 and F-07 together.

## Areas found sound

- **Triggers:** List form, CRLF files, and folded `run: >-` blocks pass. A workflow with no `run:` step fails.
- **Tests:** New cases cover F-01, F-02, F-03, and F-05.
- **Other guards:** The fix commit loosens no other check on the agent.
