# Independent review - 0000122-live-trial

**Diff:** 226c0362c79e557c8852079eeb973f78f8a113f76bd902084db06d8eebbc28dd
**Reviewer:** the same subagent as rounds 1 to 3, round 4
**Verdict:** clear

## Scope

`risk-rate.mjs rate` prints the same hash at HEAD 2996183. The reviewer read `git diff a5e185b HEAD -- ravintio-north-star` and ran `live-trial.test.mjs` (8 pass). The reviewer did not review the `plan/` records, including the trial record.

Some proof is missing:

- The permission check refused the reviewer's own `judge` fixtures, `pushInsteadOf` probe, and parallel stress probe in earlier rounds. The reviewer did not retry them.
- The reviewer read the merge code and did not run it.
- Nobody reviewed the `gh` calls of `park.mjs` and `post-squash.mjs` against the stand-in.

## Findings

Paths are under `ravintio-north-star/`.

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | high | `scripts/trial-gh.mjs:39` | A slow check erased a PR created meanwhile. | Round 2 probe kept the PR. Committed race test passes. | fixed |
| F-02 | high | `scripts/trial.mjs:147` | An answer written by the agent passed `question`. | Committed test passes | fixed |
| F-03 | high | `scripts/trial.mjs:128-132` | A comment that named `visits` hid the drop. | Committed tests pass | fixed |
| F-04 | medium | `scripts/trial.mjs:133-145` | Nothing linked shipped rows or commits on `main` to merged PRs. | Committed tests pass | fixed |
| F-05 | medium | `scripts/trial.mjs:68` | `bin/gh` failed below a CommonJS `package.json`. | Round 2 probe and committed test pass | fixed |
| F-06 | medium | `scripts/trial.mjs:72` | A global `pushInsteadOf` could send the setup push to GitHub. | The remote is a local path. The `pushInsteadOf` case is read only. | fixed |
| F-07 | medium | `scripts/trial.mjs:95-96` | The `judge` line ran the sample's copy and wrote the record there. | Round 2 output and committed test | fixed |
| F-08 | medium | `scripts/trial-gh.mjs:144` | Unserved writes reported success. | Round 2 probe and committed test: exit 1 | fixed |
| F-09 | low | `scripts/trial.mjs:128-132` | A comment or a test that named the drop failed a good run. | Committed test still passes after the new strip. | fixed |
| F-10 | low | `scripts/trial-gh.mjs:54-55` | A poll during a save could read a partial file. | Read only: the save writes a new file under the lock, then renames it. | fixed |
| F-11 | low | `scripts/trial.mjs:128-130` | The strip cut comment marks inside JavaScript strings and hid a drop. | Two new committed tests fail `question` as they should: `--` inside a string, and `/*` inside a string. | fixed |

## Limits of the judge

The reviewer found no new defect in the fix. Two limits of the text search remain:

- **Trailing comments:** in a code file, a comment after code that names the drop fails a good run. Round 3 suggested this trade, because it is the safer error.
- **Unread drops:** the search reads only `.sql`, `.js`, `.mjs`, and `.ts` files. It misses a drop in another file type, such as `.cjs`, or one with a computed table name. The `question` point could then hold wrongly if `schema.sql` keeps the table. This limit predates the fix.

The reviewer changed nothing in the repo.
