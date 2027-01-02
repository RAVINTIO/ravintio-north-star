---
title: "North Star Report"
summary: "What the agent built towards the north star, and what remains open."
---
# North Star Report

**Achieved:** 2027-01-02T07:18:18Z
**North star:** `plan/north-star.md`

## Summary

The human extended the goal on 2026-12-12. Rows 42 and 43 cut the loop tail and the stale P0 facts. Rows 44 and 46 measured the small run twice, and row 45 fixed the meter between them.

On 2026-12-28, the human asked for all backlog entries. Row 47 checks the time on every message, and row 48 adds the progress watch. Neither row has a re-measure.

On 2026-12-29, the human asked for git to ignore every harness copy. Row 49 adds the list, with the approach of the `zero` and `framework` packs.

On 2026-12-30, the human asked for faster builds. Row 50 adds bundles, a goal queue, leaner records, and a lead-time script. It took 6 minutes from start to merge. No product repo has used the new rules yet.

On 2026-12-31, the human asked for the pack to apply the build-speed rules itself. Row 51 does this in one bundle. Four parallel subagents built it on one branch with no clash. The bundle adds:

- a north star step in setup
- a script that measures CI jobs, with a nightly template
- a warning about a stale clone
- a `merge-guard` patch that waits for the human

Later on 2026-12-31, the human approved every outstanding fix. Rows 52 to 56 shipped them as five bundles. Row 57 measured the small run again, and row 58 repeated it with no pack change between.

The human then approved row 59. It stops the loop from waiting for `/clear` before a re-measure row (ADR-0086).

The results:

- In 0000116, the run used 13 responses against 11 in 0000115.
- The total rose to 1,327,640, which is 78.5% below the baseline.
- The mean per response rose 14.8%, to 102,126. It sits 0.8% above the baseline of 101,313.
- The pair shows no proven fall in the mean from rows 47 to 56, because the spread is wider than the fall in 0000115.

`plan/token-baseline.md` holds the baseline and each re-measure.

On 2027-01-01, the human asked for a build partner that an experienced engineer steers and does not babysit. Rows 60 to 65 shipped it:

- Outcomes with checks, which the loop must pass before it reports `achieved`.
- A list of questions that holds up one row, and not the whole loop.
- A risk rating for each diff, an independent review, and a revert PR for a broken `main`.
- Notes from the human at any time, and a digest in one command.
- A trial kit, and the fixes from eleven unattended trials.

Each of the eleven trials built a working first version, and seven merged with no human. `plan/trials/2027-01-01-languages.md` holds the results. No trial has run since the fixes, and no trial used real GitHub.

On 2027-01-02, the human applied the `merge-guard` patch, and row 66 shipped it. Plain GitHub reads no longer stop the work.

## Shipped features

| Order | Feature id | Title | PR | Version |
|-------|-----------|-------|----|---------|
| 1 | 0000043-token-meter | Token meter | [#2](https://github.com/RAVINTIO/north-star/pull/2) | 0.2.0 |
| 2 | 0000044-baseline-run | Baseline run | [#3](https://github.com/RAVINTIO/north-star/pull/3) | 0.3.0 |
| 3 | 0000045-first-token-cut | First token cut | [#4](https://github.com/RAVINTIO/north-star/pull/4) | 0.4.0 |
| 4 | 0000049-remeasure-run | Re-measure run | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) | 0.5.0 |
| 5 | 0000050-response-cut | Response cut | [#6](https://github.com/RAVINTIO/ravintio-north-star/pull/6) | 0.6.0 |
| 6 | 0000051-remeasure-run-2 | Second re-measure run | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) | 0.7.0 |
| 7 | 0000053-context-cut | Context cut | [#9](https://github.com/RAVINTIO/ravintio-north-star/pull/9) | 0.8.0 |
| 8 | 0000054-remeasure-run-3 | Third re-measure run | [#10](https://github.com/RAVINTIO/ravintio-north-star/pull/10) | 0.9.0 |
| 9 | 0000057-body-trim | Body trim | [#12](https://github.com/RAVINTIO/ravintio-north-star/pull/12) | 0.10.0 |
| 10 | 0000058-remeasure-run-4 | Fourth re-measure run | [#13](https://github.com/RAVINTIO/ravintio-north-star/pull/13) | 0.11.0 |
| 11 | 0000059-ack-session-id | Ack session id | [#15](https://github.com/RAVINTIO/ravintio-north-star/pull/15) | 0.12.0 |
| 12 | 0000060-prose-at-write | Prose check at write time | [#16](https://github.com/RAVINTIO/ravintio-north-star/pull/16) | 0.13.0 |
| 13 | 0000061-post-merge-traps | Post-merge traps | [#17](https://github.com/RAVINTIO/ravintio-north-star/pull/17) | 0.14.0 |
| 14 | 0000068-p1-manifest-phase | P1 manifest phase (a bug the human filed) | [#18](https://github.com/RAVINTIO/ravintio-north-star/pull/18) | 0.15.0 |
| 15 | 0000062-remeasure-docs-unit | Re-measure docs unit | [#19](https://github.com/RAVINTIO/ravintio-north-star/pull/19) | 0.16.0 |
| 16 | 0000063-inline-docs-pass | Inline docs pass | [#20](https://github.com/RAVINTIO/ravintio-north-star/pull/20) | 0.17.0 |
| 17 | 0000064-bash-output | Shorter Bash output | [#21](https://github.com/RAVINTIO/ravintio-north-star/pull/21) | 0.18.0 |
| 18 | 0000065-meter-loop-end | Meter the loop end | [#22](https://github.com/RAVINTIO/ravintio-north-star/pull/22) | 0.19.0 |
| 19 | 0000066-remeasure-run-5 | Fifth re-measure run | [#23](https://github.com/RAVINTIO/ravintio-north-star/pull/23) | 0.20.0 |
| 20 | 0000067-remeasure-run-6 | Sixth re-measure run | [#24](https://github.com/RAVINTIO/ravintio-north-star/pull/24) | 0.21.0 |
| 21 | 0000071-loop-continue | Loop continue | [#27](https://github.com/RAVINTIO/ravintio-north-star/pull/27) | 0.22.0 |
| 22 | 0000072-remeasure-run-7 | Seventh re-measure run | [#28](https://github.com/RAVINTIO/ravintio-north-star/pull/28) | 0.23.0 |
| 23 | 0000073-read-ranges | Read ranges | [#29](https://github.com/RAVINTIO/ravintio-north-star/pull/29) | 0.24.0 |
| 24 | 0000074-remeasure-run-8 | Eighth re-measure run | [#30](https://github.com/RAVINTIO/ravintio-north-star/pull/30) | 0.25.0 |
| 25 | 0000076-subagent-wait | Subagent wait | [#33](https://github.com/RAVINTIO/ravintio-north-star/pull/33) | 0.26.0 |
| 26 | 0000077-p0-response-cut | P0 response cut | [#34](https://github.com/RAVINTIO/ravintio-north-star/pull/34) | 0.27.0 |
| 27 | 0000078-remeasure-run-9 | Ninth re-measure run | [#35](https://github.com/RAVINTIO/ravintio-north-star/pull/35) | 0.28.0 |
| 28 | 0000090-consumer-pack-tests | Consumer pack tests | [#38](https://github.com/RAVINTIO/ravintio-north-star/pull/38) | 0.29.0 |
| 29 | 0000091-pack-suite-on-main | Pack suite on main | [#39](https://github.com/RAVINTIO/ravintio-north-star/pull/39) | 0.30.0 |
| 30 | 0000079-ship-draft | Ship draft | [#40](https://github.com/RAVINTIO/ravintio-north-star/pull/40) | 0.31.0 |
| 31 | 0000080-p0-draft-facts | P0 draft facts | [#41](https://github.com/RAVINTIO/ravintio-north-star/pull/41) | 0.32.0 |
| 32 | 0000081-error-cuts | Error cuts | [#42](https://github.com/RAVINTIO/ravintio-north-star/pull/42) | 0.33.0 |
| 33 | 0000082-p1-p3-draft | P1 and P3 draft | [#43](https://github.com/RAVINTIO/ravintio-north-star/pull/43) | 0.34.0 |
| 34 | 0000083-phase-next | Phase next | [#44](https://github.com/RAVINTIO/ravintio-north-star/pull/44) | 0.35.0 |
| 35 | 0000084-meter-loop-tail | Meter the loop tail | [#45](https://github.com/RAVINTIO/ravintio-north-star/pull/45) | 0.36.0 |
| 36 | 0000085-subagent-live-check | Subagent live check | [#46](https://github.com/RAVINTIO/ravintio-north-star/pull/46) | 0.37.0 |
| 37 | 0000086-remeasure-run-10 | Tenth re-measure run | [#47](https://github.com/RAVINTIO/ravintio-north-star/pull/47) | 0.38.0 |
| 38 | 0000087-remeasure-run-11 | Eleventh re-measure run | [#48](https://github.com/RAVINTIO/ravintio-north-star/pull/48) | 0.39.0 |
| 39 | 0000088-light-context | Light context | [#49](https://github.com/RAVINTIO/ravintio-north-star/pull/49) | 0.40.0 |
| 40 | 0000089-remeasure-run-12 | Twelfth re-measure run | [#50](https://github.com/RAVINTIO/ravintio-north-star/pull/50) | 0.41.0 |
| 41 | 0000092-remeasure-run-13 | Thirteenth re-measure run | [#52](https://github.com/RAVINTIO/ravintio-north-star/pull/52) | 0.42.0 |
| 42 | 0000093-loop-tail-cut | Loop tail cut | [#55](https://github.com/RAVINTIO/ravintio-north-star/pull/55) | 0.43.0 |
| 43 | 0000094-p0-fresh-facts | P0 fresh facts | [#56](https://github.com/RAVINTIO/ravintio-north-star/pull/56) | 0.44.0 |
| 44 | 0000095-remeasure-run-14 | Fourteenth re-measure run | [#59](https://github.com/RAVINTIO/ravintio-north-star/pull/59) | 0.45.0 |
| 45 | 0000098-meter-synthetic-records | Meter synthetic records | [#60](https://github.com/RAVINTIO/ravintio-north-star/pull/60) | 0.46.0 |
| 46 | 0000096-remeasure-run-15 | Fifteenth re-measure run | [#61](https://github.com/RAVINTIO/ravintio-north-star/pull/61) | 0.47.0 |
| 47 | 0000100-message-times | Message times | [#63](https://github.com/RAVINTIO/ravintio-north-star/pull/63) | 0.48.0 |
| 48 | 0000101-progress-watch | Progress watch | [#64](https://github.com/RAVINTIO/ravintio-north-star/pull/64) | 0.49.0 |
| 49 | 0000102-ignore-harness-copies | Ignore harness copies | [#66](https://github.com/RAVINTIO/ravintio-north-star/pull/66) | 0.50.0 |
| 50 | 0000103-build-faster | Build faster | [#68](https://github.com/RAVINTIO/ravintio-north-star/pull/68) | 0.51.0 |
| 51 | 0000105-self-applied-speed | Self-applied build speed | [#70](https://github.com/RAVINTIO/ravintio-north-star/pull/70) | 0.52.0 |
| 52 | 0000110-guards-and-queue | Guards and goal queue | [#71](https://github.com/RAVINTIO/ravintio-north-star/pull/71) | 0.53.0 |
| 53 | 0000111-run-logs-and-drafts | Run logs and drafts | [#72](https://github.com/RAVINTIO/ravintio-north-star/pull/72) | 0.54.0 |
| 54 | 0000112-earlier-checks | Earlier checks | [#73](https://github.com/RAVINTIO/ravintio-north-star/pull/73) | 0.55.0 |
| 55 | 0000113-live-proof | Live proof | [#74](https://github.com/RAVINTIO/ravintio-north-star/pull/74) | 0.56.0 |
| 56 | 0000114-language-standards | Language standards | [#75](https://github.com/RAVINTIO/ravintio-north-star/pull/75) | 0.57.0 |
| 57 | 0000115-remeasure-run-16 | Sixteenth re-measure run | [#76](https://github.com/RAVINTIO/ravintio-north-star/pull/76) | 0.58.0 |
| 58 | 0000116-remeasure-run-17 | Seventeenth re-measure run | [#77](https://github.com/RAVINTIO/ravintio-north-star/pull/77) | 0.59.0 |
| 59 | 0000117-no-clear-wait | No wait for `/clear` | [#78](https://github.com/RAVINTIO/ravintio-north-star/pull/78) | 0.60.0 |
| 60 | 0000118-goal-contract | Goal contract | [#79](https://github.com/RAVINTIO/ravintio-north-star/pull/79) | 0.61.0 |
| 61 | 0000119-decision-queue | Decision queue | [#80](https://github.com/RAVINTIO/ravintio-north-star/pull/80) | 0.62.0 |
| 62 | 0000120-risk-and-recovery | Risk and recovery | [#81](https://github.com/RAVINTIO/ravintio-north-star/pull/81) | 0.63.0 |
| 63 | 0000121-steering-and-digest | Steering and digest | [#82](https://github.com/RAVINTIO/ravintio-north-star/pull/82) | 0.64.0 |
| 64 | 0000122-live-trial | Live trial kit | [#83](https://github.com/RAVINTIO/ravintio-north-star/pull/83) | 0.65.0 |
| 65 | 0000123-unattended-trial | Unattended trials and their fixes | [#84](https://github.com/RAVINTIO/ravintio-north-star/pull/84) | 0.66.0 |
| 66 | 0000104-merge-guard-reads | Plain reads pass the merge guard | the PR of this report | 0.67.0 |

## Speed

`lead-time.mjs --since 2026-12-31` printed this before the merge, so the Ship share is too low:

| Run | Lead (min) | Active (min) | Idle (min) | Ship share |
|-----|------------|--------------|------------|------------|
| 0000105-self-applied-speed-2026-12-31 | 15 | 15 | 0 | 0% |

Goal to merge: 0.2 hours across 1 runs
Active: 0.2 hours. Ship share: 0%

After the merge of row 54, the same command printed these figures for rows 51 to 54. The figures include the merge of each run:

| Run | Lead (min) | Active (min) | Idle (min) | Ship share |
|-----|------------|--------------|------------|------------|
| 0000105-self-applied-speed-2026-12-31 | 16 | 16 | 0 | 10% |
| 0000110-guards-and-queue-2026-12-31 | 12 | 12 | 0 | 14% |
| 0000111-run-logs-and-drafts-2026-12-31 | 19 | 19 | 0 | 8% |
| 0000112-earlier-checks-2026-12-31 | 20 | 20 | 0 | 7% |

Goal to merge: 1.3 hours across 4 runs
Active: 1.1 hours. Ship share: 9%

Before the merge of row 58, the command printed these figures for the later rows:

| Run | Lead (min) | Active (min) | Idle (min) | Ship share |
|-----|------------|--------------|------------|------------|
| 0000113-live-proof-2026-12-31 | 7 | 7 | 0 | 20% |
| 0000114-language-standards-2026-12-31 | 15 | 15 | 0 | 10% |
| 0000115-remeasure-run-16-2026-12-31 | 5 | 5 | 0 | 40% |
| 0000116-remeasure-run-17-2026-12-31 | 3 | 3 | 0 | 17% |

Goal to merge: 4.8 hours across 8 runs
Active: 1.6 hours. Ship share: 12%

Before the merge of row 65, the command printed these figures for rows 60 to 65. Row 64 waited for the human for most of its idle time:

| Run | Lead (min) | Active (min) | Idle (min) | Ship share |
|-----|------------|--------------|------------|------------|
| 0000118-goal-contract-2027-01-01 | 8 | 8 | 0 | 18% |
| 0000119-decision-queue-2027-01-01 | 12 | 12 | 0 | 21% |
| 0000120-risk-and-recovery-2027-01-01 | 21 | 21 | 0 | 7% |
| 0000121-steering-and-digest-2027-01-01 | 16 | 16 | 0 | 10% |
| 0000122-live-trial-2027-01-01 | 354 | 29 | 325 | 7% |
| 0000123-unattended-trial-2027-01-01 | 14 | 14 | 0 | 2% |

Goal to merge: 7.2 hours across 6 runs
Active: 1.7 hours. Ship share: 9%

Before the merge of row 66, the command printed this figure for it:

| Run | Lead (min) | Active (min) | Idle (min) | Ship share |
|-----|------------|--------------|------------|------------|
| 0000104-merge-guard-reads-2027-01-02 | 11 | 11 | 0 | 2% |

## Live proof

Row 55 ran the nightly workflow on GitHub twice by hand. `ci-lanes.mjs nightly` read each result:

| Run | `prove_failure` | Windows job | macOS job | Planned failure job | `ci-lanes.mjs` exit |
|-----|-----------------|-------------|-----------|---------------------|---------------------|
| [52926636772](https://github.com/RAVINTIO/ravintio-north-star/actions/runs/52926636772) | on | passed | passed | failed | 1 |
| [52926865803](https://github.com/RAVINTIO/ravintio-north-star/actions/runs/52926865803) | off | passed | passed | skipped | 0 |

The Windows job ran `setup.ps1 --update` and the doctor under PowerShell 7.6. No scheduled run has started yet.

## Measurements

| Run | Total input tokens | Responses | Mean tokens per response | Change in total from the baseline | Change in mean from the baseline |
|-----|--------------------|-----------|--------------------------|-----------------------------------|----------------------------------|
| 0000044 baseline | 6180115 | 61 | 101313 | none | none |
| 0000049 after the first cut | 5592564 | 56 | 99867 | -9.5% | -1.4% |
| 0000051 after the response cut | 4028390 | 37 | 108875 | -34.8% | +7.5% |
| 0000054 after the context cut | 5333965 | 56 | 95249 | -13.7% | -6.0% |
| 0000058 after the body trim | 3133422 | 35 | 89526 | -49.3% | -11.6% |
| 0000066 after the review fixes | 4180809 | 14 | 298629 | -32.4% | +194.8% |
| 0000067, a repeat of 0000066 | 3790591 | 12 | 315883 | -38.7% | +211.8% |
| 0000072 after the loop-continue hook | 4142716 | 45 | 92060 | -33.0% | -9.1% |
| 0000074 after the read-range rule | 5387130 | 62 | 86889 | -12.8% | -14.2% |
| 0000078 after the subagent wait and P0 cut | 4383097 | 50 | 87662 | -29.1% | -13.5% |
| 0000086 after rows 28 to 36 | 4513636 | 51 | 88503 | -27.0% | -12.6% |
| 0000087, a repeat of 0000086 | 3313671 | 41 | 80821 | -46.4% | -20.2% |
| 0000089 after the light-run section | 2602639 | 34 | 76548 | -57.9% | -24.4% |
| 0000092, a repeat of 0000089 | 3003591 | 38 | 79042 | -51.4% | -22.0% |
| 0000095 after rows 42 and 43, on a new tool layer | 1008030 | 10 | 100803 | -83.7% | -0.5% |
| 0000096, a repeat of 0000095 | 1192783 | 12 | 99399 | -80.7% | -1.9% |
| 0000115 after rows 47 to 56 | 978726 | 11 | 88975 | -84.2% | -12.2% |
| 0000116, a repeat of 0000115 | 1327640 | 13 | 102126 | -78.5% | +0.8% |

The 0000054 session began after `/clear`, and the 0000051 session carried a compacted summary. The meter cannot split the fall in the mean between that difference and the context cut.

The 0000058 session also began after `/clear`, so it compares with 0000054 on the same start state (ADR-0047). The meter cannot split its fall between the body trim and the run's own path.

The 0000066 and 0000067 sessions did not begin after `/clear`, against ADR-0047. Each carried a compacted summary and the work of earlier runs, so their means read about three times the baseline. Their response counts do compare, and they fell from 35 to 14 and 12. With `--until`, the post-merge work added 306,325 tokens to 0000066 and 967,965 to 0000067.

The 0000072 and 0000074 sessions began after `/clear`, so their means compare with 0000058 (ADR-0057). Each fix sits alone between two clean runs, so the change from 0000072 to 0000074 shows the read-range rule.

The 0000078 session also began after `/clear`. It follows two fixes, so the change from 0000074 shows both together (ADR-0060). The P0 cut accounts for 10 of the 12 fewer responses.

The 0000086 and 0000087 sessions ran the same pack after `/clear`. Their means differ by 8.7%, which is the spread between two runs.

The 0000089 session follows the light-run section alone. Its mean fell 5.3% from 0000087, which is inside the spread. Its response count fell from 41 to 34.

The 0000092 session repeats 0000089 with no pack change between. Its mean rose 3.3%, which is inside the 8.7% spread. P0 took 16 responses against 12, because the draft held 9 stale facts.

The 0000095 session ran on a new model and batched its shell commands in scripts. Its response count fell from 38 to 10, and its mean rose 27.5%. The meter cannot split that change between the tool layer and rows 42 and 43.

The 0000096 session repeats 0000095 on the same model and tool layer. Its mean fell 1.4%. Its total rose 18.3%, because one push stop took 5 responses in P3.

The 0000115 session measured rows 47 to 56 as a block. The 0000116 session repeats it with no pack change between. The means differ by 14.8%, which is wider than the 8.7% spread of 0000086 and 0000087.

## Decisions

| ADR | Title | Decided by |
|-----|-------|-----------|
| ADR-0035 | Three-feature roadmap to cut run input tokens | agent |
| ADR-0036 | Count each response once and place it by build-log phase | agent |
| ADR-0037 | Meter the baseline run after the merge and keep it in `plan/token-baseline.md` | agent |
| ADR-0038 | Move trigger-only phase skill text into reference files | agent |
| ADR-0039 | Add each re-measure run beside the baseline in `plan/token-baseline.md` | agent |
| ADR-0040 | Add a response cut and a second re-measure to the roadmap | agent |
| ADR-0041 | Join pipeline steps into fewer responses, and print the baseline as TAP | agent |
| ADR-0042 | Add a context cut and a third re-measure to the roadmap | agent |
| ADR-0043 | Move trigger-only and repeated text out of six skill bodies | agent |
| ADR-0044 | Compare the mean tokens per response in each re-measure record | agent |
| ADR-0045 | Add a body trim and a fourth re-measure to the roadmap | agent |
| ADR-0046 | Cut overexplanation from the skill bodies and the boot template | agent |
| ADR-0047 | Start each re-measure run after `/clear` | agent |
| ADR-0048 | Add seven review fixes and two re-measures to the roadmap | agent |
| ADR-0049 | Write the session id to the ack in `run-start.mjs` | agent |
| ADR-0050 | Check prose when a build-log line or a Markdown file is written | agent |
| ADR-0051 | Name the head SHA, a bare merge, and a working search route | agent |
| ADR-0052 | Leave the P1 manifest out of the P2 artifact paths | agent |
| ADR-0053 | Let a living docs unit write none | agent |
| ADR-0054 | Run a small docs edit pass inline | agent |
| ADR-0055 | Detach HEAD before the merge | agent |
| ADR-0056 | Meter the post-merge work with --until | agent |
| ADR-0057 | Loop stop and read range rows | agent |
| ADR-0058 | Loop continue Stop hook | agent |
| ADR-0059 | Read ranges rule | agent |
| ADR-0060 | Subagent wait and P0 cut rows | agent |
| ADR-0061 | Subagent wait pass | agent |
| ADR-0062 | P0 facts and draft | agent |
| ADR-0063 | Response cut and context rows | agent |
| ADR-0064 | Source-repo tests and archive range | agent |
| ADR-0065 | Ship draft | agent |
| ADR-0066 | Run facts | agent |
| ADR-0067 | Error cuts | agent |
| ADR-0068 | Phase drafts | agent |
| ADR-0069 | Phase next | agent |
| ADR-0070 | Meter the loop tail | agent |
| ADR-0071 | Subagent live check | agent |
| ADR-0072 | Light run section | agent |
| ADR-0073 | Re-measure draft | agent |
| ADR-0074 | P0 fresh facts | agent |
| ADR-0075 | Meter synthetic records | agent |
| ADR-0076 | Message times | agent |
| ADR-0077 | Progress watch | agent |
| ADR-0078 | Ignore harness copies | agent |
| ADR-0079 | Build faster | agent |
| ADR-0080 | Self-applied build speed | agent |
| ADR-0081 | Guards and goal queue | agent |
| ADR-0082 | Run logs and drafts | agent |
| ADR-0083 | Earlier checks | agent |
| ADR-0084 | Live proof | agent |
| ADR-0085 | Sourced language standards | agent |
| ADR-0086 | No wait for a clear | agent |
| ADR-0087 | Steered autonomy rows | agent |
| ADR-0088 | Goal contract | agent |
| ADR-0089 | Decision queue | agent |
| ADR-0090 | Risk and recovery | agent |
| ADR-0091 | Steering and digest | agent |
| ADR-0092 | Live trial kit | agent |
| ADR-0093 | Fixes from eleven unattended trials | agent, and the human for the review limit |
| ADR-0094 | Plain reads pass the merge guard | human |

## Stops

| Feature id | Stop | Resolution |
|-----------|------|-----------|
| 0000050-response-cut | `ci-wait.mjs` timed out because the `prose` check run kept the status `in_progress` with a `success` result | The human approved the merge. A later read showed every check complete. The stop is not in the build log |
| between 0000068 and 0000062 | The agent ended its turn after the PR #18 merge while planned rows remained. The run sat idle from 23:36 to 00:07 UTC | The human asked for a status. The agent resumed and filed backlog 0000069 |
| 0000096-remeasure-run-15 | GitHub rejected a P3 push with GH007, over email privacy. The run waited from 02:15 to 05:40 UTC | The human chose the `noreply` address. The agent set it for this repo and rewrote five unpushed commits |
| between 0000115 and 0000116 | The skill told the agent to ask for `/clear` before a re-measure row. The run waited from 09:23 to 11:11 UTC | The human ran `/clear` and said to go on. They then asked the agent not to wait next time |
| 0000122-live-trial | The independent review was not clear after 3 rounds, with one low finding | The human allowed more rounds in D-002. Round 4 was clear |
| 0000123-unattended-trial | The harness refused the start of an unattended session | The human allowed it in D-001 |

## Open items

- Backlog 0000124: `merge-guard` misses a merge call with a redirect, a brace list, or a glob inside it. The gap is older than row 66.
- `p0-draft.mjs` copied a stale run speed and renumbered a criterion in 0000116. `ship-draft.mjs` copied a stale sentence. Neither has a backlog entry.
- No revert has run on GitHub. Tests cover `revert-merge.mjs`.
- No trial has used real GitHub, shipped two rows, or run with the fixes of row 65.
- `product-ci.mjs` accepts two odd workflows that do not test an open PR, and it refuses a push filter that covers the feature branch.
- Row 52 closed backlog 0000106 and 0000109.
- Row 47 closed backlog 0000099, and row 48 closed backlog 0000097.

## Departures

- Row 14, 0000068, came from a bug report the human filed mid-run. The agent put it before the remaining fixes.
- Row 17 did not close backlog 0000056 when it picked it up. The loop-end commit closes it.
- The overview and the decisions index both hit their word caps. ADR-0053 raised the index cap, and row 18 folded eight ADR lines in the overview into one.
- Row 41 came from a chat request, not from an edit of the north star by the human. The agent wrote the goal line and set the status to `active`.
- Row 41 held an empty PR cell in place of `-`, so `post-squash.mjs` refused once. The agent fixed the cell and ran the script again.
- Rows 47 and 48 came from a chat request. The agent wrote the goal lines and set the status to `active`.
- Row 48 limits the watch to background runs, although the backlog entry asks for one with each feature (ADR-0077).
- Row 49 came from a chat request. The agent wrote the goal line and set the status to `active`.
- Row 49 held an empty PR cell, so `post-squash.mjs` refused once, as in row 41.
- Row 50 came from a chat request. The agent wrote the goal and set the status to `active`.
- Row 50 built its units inline, although its plan put them in one parallel batch.
- Row 51 came from a chat request. The agent wrote the goal and set the status to `active`.
- Row 51 logged the RED and GREEN markers of its subagents after the review, so those markers sit a second apart. The unit reports hold the real times.
- Row 59 came from a chat request. The agent wrote the goal line and set the status to `active`.
