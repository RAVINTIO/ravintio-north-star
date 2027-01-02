---
title: "North Star"
status: "achieved"
speed: "fast"
---
# North Star

> The human writes this file. A few loose lines are enough. The agent plans, builds, and merges features towards it without a human gate. The agent stops only for a real risk or a north-star conflict.

## Goal

Reduce the input tokens of a run.

Measure a baseline first with a very small run, such as a one-line text change. Count the input tokens from the session transcript, including cache reads and cache writes. Measure the same small run again after each change, and compare it with the baseline.

Then lower the context that each response re-reads. The second re-measure showed a mean of 108,875 tokens per response, 7.5% above the baseline. Cut the largest source of that context the pack owns, and measure the same small run again.

Then cut the overexplanation from `CLAUDE.md` and the skill bodies: waffle, change history, and descriptions of what a script or hook already does. Remove the tests that pin that text. Measure the same small run again.

Then fix every outstanding item from the 0000058 review and the backlog, and measure the same small run twice:

- Write the session id to the ack, so the strict-mode banner stops costing a response.
- Run the prose check when the agent writes a line, not only at commit.
- Document the two post-merge traps: the PR head SHA for `post-squash.mjs`, and a merge command with no pipe.
- Give each re-measure run a living docs unit by default.
- Keep the docs edit pass inline for a small diff.
- Shorten the Bash output of the pack scripts and the agent's own reads.
- Meter the loop end as well as P0 to P4.
- Repeat the re-measure, so two runs show the normal spread.

Then stop the loop from ending a turn while a planned or active roadmap row remains (backlog 0000069). Re-measure the same small run in a session started after `/clear`, so the mean compares with 0000058. Then read file ranges in place of whole files (backlog 0000070), and re-measure again after `/clear`.

Then let the `loop-continue` hook allow a turn that waits on a subagent (backlog 0000075). Then cut the responses that P0 takes in the small run. In 0000074, P0 took 28 of the 62 responses. Re-measure the same small run after `/clear`.

First make `pack-tests` pass in a repo that imports the pack. Three of its tests fail there.

Then cut the responses the small run still takes. In 0000078, P4 took 12 of the 50 responses, and five responses fixed avoidable errors:

- Draft the P4 changelog, build report, and PR body from a like run.
- Fill the P0 draft from the facts that `run-start.mjs` prints, and run the prose check on the draft.
- Remove the avoidable errors: the confirmation stamp format, `git add` with a shell variable, the same-second GREEN, and the zsh word split.
- Draft the P1 and P3 artifacts from a like run.
- Close one phase and open the next in one command.
- Meter the loop end through its final merge.
- Run the subagent wait from 0000076 live once.

Re-measure the same small run after `/clear`, twice, so the pair shows the spread. Then lower the fixed context that each response of a light-track run re-reads, and re-measure once more after `/clear`.

Then re-measure the same small run once more after `/clear`, with no pack change since 0000089, so the record adds a point to the spread.

Then cut the two largest costs that 0000092 showed:

- Cut the loop tail. After the final merge, the loop end took 22 responses and 2,269,940 tokens, which is 43% of the run with the tail. Write the re-measure record, the report update, and the loop-end PR body from the meter output.
- Cut the stale facts that `p0-draft.mjs` copies from the like run. In 0000092 it copied 9, and P0 took 16 responses against 12 in 0000089. Take the comparison runs and the P0 target from `plan/token-baseline.md`.

Re-measure the same small run after `/clear`, twice, so the pair shows the spread.

Then close the two open backlog entries:

- Put the local time at the start of every message, and warn on a miss. This covers mid-turn messages and replies between runs (backlog 0000099).
- Ship a script that prints one line per phase change, pull request change, push, and check result of a feature. Have the orchestrator relay each line (backlog 0000097).

Then keep every harness copy out of git, because `ravintio-north-star/` already holds the source. Follow the approach of the `zero` and `framework` packs: list the harness folders and boot files in `.gitignore`. `.claudeignore` stays tracked.

Then cut the hours from a goal to working software. The human set this on 2026-12-30, after the logs of nine projects showed that the process costs more time than the coding. Token use no longer limits a run. Ship these as one bundle:

- Build about four features on one branch, with one PR and one set of records. Group small fixes in tens.
- Run parallel subagents on that branch, each with its own files, and one lead that commits. Use no worktrees.
- Keep PR checks to the essentials. Run mutation and soak tests nightly.
- Never wait on a routine choice. Log a record-keeping fault and carry on.
- Queue several goals, so the loop starts the next one itself.
- Shrink the records of a run.
- Measure the hours from goal to merge.
- Stop `merge-guard` from blocking read-only commands.

Then make the pack apply the build-speed improvements itself, so a product repo needs no hand-written prompt. The human set this on 2026-12-31. Version 0.51.0 already ships the bundle rules, the goal queue, the lean records, `goal-next.mjs`, and `lead-time.mjs`. Read ADR-0079 first, and do not rebuild those. Ship these as one bundle, on one branch with one PR:

- **Complete update:** After the pack copy, `setup.sh --update` and `setup.ps1` add a missing `## Next goals` section to `plan/north-star.md`. If `speed` is `standard`, they offer `fast` and change it only when the human agrees. They never touch the goals, the status, or the quality bar.
- **CI lanes:** A script reads recent PR runs with `gh` and prints the time per job. It flags mutation, soak, load, and extra-browser jobs, and estimates the wall time that a move to nightly saves. A nightly workflow template and its steps ship with it. A move keeps the score floors, client counts, and durations. Make no move if the saving is small, or if the quality bar requires the tests on every PR. An ADR in the product repo records that exception.
- **CI lane test cases:** Proximity chat runs parallel PR jobs of 18 minutes (mutation), 10 (long soak), and 9 (end-to-end), so the first two move. Event-storming runs parallel jobs of 5 to 7 minutes, so nothing moves.
- **Nightly runs:** They start on `schedule` and `workflow_dispatch` only, never on a push. A failed nightly run becomes the first row of the next bundle.
- **Post-merge records:** No PR holds only records. They go in the feature PR or the next bundle.
- **Stale clones:** At session start, fetch. Warn when the clone is behind GitHub `main`, or sits on a branch whose feature has shipped. Never discard uncommitted work.
- **`merge-guard` (backlog 0000104):** Do not change the live hook. Write the read-only fix and its tests as a proposal for the human to apply. This replaces the `merge-guard` line of the goal before it.
- **Live proof:** Build this bundle with parallel subagents on the one branch. Run `lead-time.mjs` on the run. Report lead, active, idle, and Ship share, and whether the subagents worked without a clash.

Do not change the event-storming or proximity chat repos in this goal.

Then close every outstanding fix and recommendation. The human approved this on 2026-12-31. Ship these as five bundles, with one branch and one PR each. In each P0, check every item against the current code and drop any that already work.

- **Guards and goal queue:**
  - Catch a merge call with split words, or with flags between the words (backlog 0000109). Rebuild the `merge-guard` proposal of backlog 0000104 to fit. The human applies that proposal.
  - Skip code fences and keep CRLF line endings in `goal-next.mjs` (backlog 0000106).
  - Accept an empty PR cell in `post-squash.mjs`.
  - Check the commit email at the run start, before GitHub can reject a push.
- **Run logs and drafts:**
  - Let a subagent log its own RED and GREEN times.
  - Run the test of a unit before its GREEN marker.
  - Accept `Done` for a docs unit with no RED line.
  - Refuse a typed time in a log line.
  - Remove the stale facts that `p0-draft.mjs` still copies into the P0, P1, and P3 drafts.
  - Stop `remeasure-draft.mjs` from setting the `Achieved` time before the loop ends.
- **Earlier checks:**
  - Warn about a size cap before an edit.
  - Trim the overview and the skill bodies, so each has room.
  - List the overview and the decisions index in each plan that needs them.
  - Name `prose-check.mjs check --files` in the implement skill.
  - Rank the token sources in the meter.
- **Live proof:**
  - Run `setup.ps1 --update`.
  - Run the nightly workflow and its failure path on GitHub.
  - Record the lead time of the first three bundles.
  - Re-measure the small run twice, each time after `/clear`.
- **Language standards:** Fill the 30 placeholder files across 15 languages, from official documentation.

Then stop the loop from waiting for `/clear`. The human approved this on 2026-12-31. The `ravintio-north-star` skill still tells the agent to stop and ask for `/clear` before a re-measure row. Remove that stop, start the row in the same session, and have the record note how the session began.

Then make the pack a build partner that an experienced engineer steers and does not babysit. The human set this on 2027-01-01: fewer interruptions, and autonomous work that is safer and has a clear purpose. Past runs show two gaps. One blocked item stops the whole loop, and `achieved` means only that the roadmap is empty. Ship these as five bundles, with one branch and one PR each:

- **Goal contract:** The north star names outcomes, and each outcome has a check that a script can run. The loop reports `achieved` only when every check passes. Each roadmap row names the outcome it serves. The loop opens with one short brief of its plan and assumptions, and does not wait for a reply. This bundle also fixes the stale facts in the P0 and ship drafts, and the missing overview size warning.
- **Decision queue:** An item that needs the human waits in one list, with its options and a recommendation. The loop goes on with every row that does not depend on it. Destructive schema changes, credentials, and open security findings still need the human's answer.
- **Risk and recovery:** A script rates each diff by what it touches. A high-risk diff gets an independent review before the merge. After each merge, the loop checks the health of `main`. If the merge broke it, the loop raises a revert PR.
- **Steering and digest:** The human can leave a note at any time, and the loop picks it up at the next safe point. One command prints what shipped, which decisions deserve a look, and what waits.
- **Live trial:** Build a small sample application from a north star, with the new rules. Count the interruptions, and report what the trial did not prove.

Do not loosen a guard on the agent's own actions. The human still applies the `merge-guard` proposal of backlog 0000104.

Then ship that proposal. The human applied it on 2027-01-02 and told the agent to finish it. Document the reads that now pass, close the backlog entry, and merge after a clear review.

## Next goals

None.

## Limits

None.

## Quality bar

Pack defaults.

## Status

`status` in the front matter takes `active` or `achieved`. The agent sets `achieved` when the roadmap holds no planned feature. Set it back to `active`, and extend the goal, to restart the loop.

`speed` takes `standard` or `fast`. A missing or unknown value counts as `standard`.
