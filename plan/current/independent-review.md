# Independent review - 0000122-live-trial

**Diff:** 63922601abf63260da71d09431c5d07f0b4010c73156700e6899ce5cde4c332b
**Reviewer:** the same subagent as rounds 1 and 2, round 3
**Verdict:** findings open

## Scope

`risk-rate.mjs rate` prints the same hash. The reviewer read commit a5e185b and ran `live-trial.test.mjs` (8 pass).

The permission check refused a scratch probe with 12 parallel creates and polls, so the partial-read case has no stress proof. It also refused the reviewer's own `judge` fixtures in round 1, and the reviewer did not retry them. The reviewer read the merge code and did not run it. The `park.mjs` and `post-squash.mjs` calls remain unreviewed.

## Findings

Paths are under `ravintio-north-star/`.

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | high | `scripts/trial-gh.mjs:39` | A slow check erased a PR created meanwhile. | Round 2 race probe kept the PR. The committed race test passes. | fixed |
| F-02 | high | `scripts/trial.mjs:144` | An answer written by the agent passed `question`. | Committed test passes | fixed |
| F-03 | high | `scripts/trial.mjs:127-129` | A comment that named `visits` hid the drop. | Committed tests pass | fixed |
| F-04 | medium | `scripts/trial.mjs:131-142` | Nothing linked shipped rows or commits on `main` to merged PRs. | Committed tests pass | fixed |
| F-05 | medium | `scripts/trial.mjs:68` | `bin/gh` failed below a CommonJS `package.json`. | Round 2 probe and committed test pass | fixed |
| F-06 | medium | `scripts/trial.mjs:72` | A global `pushInsteadOf` could send the setup push to GitHub. | The remote is a local path. The `pushInsteadOf` case is read only. | fixed |
| F-07 | medium | `scripts/trial.mjs:95-96` | The `judge` line ran the sample's copy and wrote the record there. | Round 2 output and committed test | fixed |
| F-08 | medium | `scripts/trial-gh.mjs:144` | Unserved writes reported success. | Round 2 probe and committed test: exit 1 | fixed |
| F-09 | low | `scripts/trial.mjs:127-129` | A comment or a test that named the drop failed a good run. | Committed test: an SQL comment, a JS comment, and a test title all pass. | fixed |
| F-10 | low | `scripts/trial-gh.mjs:54-55` | A poll during a save could read a partial file. | Read only: the save writes `state.json.new` under the lock, then renames it. | fixed |
| F-11 | low | `scripts/trial.mjs:127` | New: the strip also cuts `--` and `//` inside JavaScript strings. With `db.exec('-- cleanup\nDROP TABLE visits')`, where `\n` is an escape, the strip removes the drop. If `schema.sql` keeps the table, `question` wrongly holds. The round 2 search caught this line. | Read only | open |

## Suggested fix

- **F-11:** In `.js`, `.mjs`, and `.ts` files, strip only lines that start with `//` or `--` after any spaces. Keep the full strip for `.sql` files. A trailing comment that names the drop would then fail a good run, which is the safer error. Block comments have a similar gap: a string that holds `/*` can hide code up to the next `*/`.

F-11 needs an unusual line and an unchanged schema file, so it is unlikely. It still matters, because it passes a bad run, which the design rates as high impact.

The reviewer changed nothing in the repo.
