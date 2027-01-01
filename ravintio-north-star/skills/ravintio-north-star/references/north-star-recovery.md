# North-star reference: a merge that broke main

> Read this file when `main-health.mjs` exits 1 or 3. The `ravintio-north-star` `SKILL.md` points here from Step 5.

If it exits 3, no check ran in time. Run the suite in a clean clone of `origin/main`. If it passes, log that and go on. If it fails, go on with step 2.

1. Rule out a flaky check. Find the run with `gh api 'repos/{owner}/{repo}/actions/runs?head_sha={merge sha}'`. Rerun its failed jobs once with `gh api -X POST repos/{owner}/{repo}/actions/runs/{run id}/rerun-failed-jobs`. Then run `main-health.mjs` again. If it passes now, file a backlog entry for the flaky check and go on.
2. Commit the work of the active row on its branch.
3. Run `node ravintio-north-star/scripts/revert-merge.mjs {feature-id} {merge sha}`. It cuts a `hotfix/` branch that takes the code back in one commit, and keeps the records and the version.
4. Run the suite on that branch. Push it, raise its PR with the failed check and the cause as far as known, and wait for green CI. A pure revert needs no independent review. Merge it with an allowed shape. Then run `main-health.mjs` on that merge with `--base {the commit before the bad merge}`.
5. Go back to the branch of the active row, and merge `origin/main` into it.
6. Add a `planned` row above the other free ones: `{outcome id}: redo {feature-id}, which broke {check}`. Log the revert and its PR in the change log. The old row stays `shipped`, because its records stay.

<!-- rule: ns-main-first --> While a check fails on `main`, merge nothing but the revert or the fix.

If `revert-merge.mjs` exits 1, later work sits on top of the bad change. Fix it forward as the next row, and check that merge with the same `--base` as in step 4. If it exits 2 because of a migration, or if the revert does not heal `main`, take the loop stop for a broken `main`.
