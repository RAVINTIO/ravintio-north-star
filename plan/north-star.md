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

## Next goals

None.

## Limits

None.

## Quality bar

Pack defaults.

## Status

`status` in the front matter takes `active` or `achieved`. The agent sets `achieved` when the roadmap holds no planned feature. Set it back to `active`, and extend the goal, to restart the loop.

`speed` takes `standard` or `fast`. A missing or unknown value counts as `standard`.
