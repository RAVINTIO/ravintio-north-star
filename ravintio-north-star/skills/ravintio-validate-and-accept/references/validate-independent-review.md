# Validate reference: independent review

> Read this file when `risk-rate.mjs rate` prints `risk: high`. The `ravintio-validate-and-accept` `SKILL.md` points here from its Pack Index.

<!-- rule: p3-independent-review --> The lead wrote the code, so the lead does not clear it. A subagent with a fresh context reviews the diff.

1. Commit all code. Then run `node ravintio-north-star/scripts/risk-rate.mjs rate`, and keep its reasons and hash.
2. Dispatch one subagent at the primary tier. Give it only these things:
   - the repo path, the base commit, and the reasons
   - the requirement files and the limits in `plan/north-star.md`
   - the order to look for real defects and to prove each one with a command or a scratch repo
   - the order to change nothing outside its scratch folder
   - the path of `ravintio-north-star/templates/independent-review.template.md`
   Leave out the lead's own view of the risks, so that it does not steer the reviewer.
3. Write its report to `plan/current/independent-review.md` with its findings unchanged.
4. Fix each critical, high, and medium finding, with a failing test first. Accept a low one only with a reason.
5. Commit, and send the change and the new hash to the same reviewer. It confirms each fix and sets the verdict. Write its words, the new hash, and the round number to the file.
6. Run `node ravintio-north-star/scripts/risk-rate.mjs gate`. It passes only with the verdict `clear` for the current diff. `run-archive.mjs` runs it again, and so does the merge step. After the archive, the file is in the archive folder. A later code fix needs a new round there. So does a merge of `origin/main` that moves the reviewed lines.

<!-- rule: p3-review-verdict --> The lead never sets or improves a verdict. There is no limit on the rounds, so go on while each one closes a finding. If one finding is still open after 3 fixes, take the row stop for a failing check. After a clear verdict, leave the reviewed files alone, because each change needs a new round.
