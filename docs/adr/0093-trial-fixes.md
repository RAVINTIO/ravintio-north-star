---
title: "ADR 0093: Fixes from eleven unattended trials"
summary: "Record rules no longer stop finished work, a green check covers the product, and the review goes on while it makes progress."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0093 - Fixes from eleven unattended trials

**Skill:** plan
**Feature:** 0000123-unattended-trial
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

Eleven unattended sessions each built a small application in its own repo. Seven merged. Three stopped because the agent committed the build report before P4 opened, and one stopped at the limit of three review rounds. The results are in `plan/trials/2027-01-01-languages.md`.

## Decision

1. The `pre-commit` hook refuses a report of P1, P3, or P4 while its phase is not open. `build-log-check.mjs` stays as strict as before.
2. The independent review has no limit on its rounds. The row stops when one finding is still open after 3 fixes. The human approved this in D-002.
3. `goal-check.mjs achieve` sets the archived active row to `shipped`, and it refuses while a planned row or a row with no archive remains. `post-squash.mjs` adds the PR link later.
4. The prose checks skip `plan/north-star.md`, because the human writes it. The human saw this fix in the trial report, and told the agent to go ahead. The agent also edits that file, and its lines there get no style check.
5. `run-archive.mjs` refuses a run with product files and no CI job beside the pack suite.
6. `merge-guard` also refuses harmless reads, and it stays as it is. The human applies that patch from backlog 0000104.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Let the log check accept an early report | No stop | It loosens a check on the records of the agent | A check at the commit stops the fault at its source |
| Let the agent rewrite its local commits | No new check | Auto mode refused it in two trials as a way around oversight | History stays as it is |
| Set every row to `shipped` before its merge | `main` is right after each row | The stop hook would let the loop end between the archive and the merge | Only the last row needs it, because the next bundle carries the other records |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two new scripts, one Git hook, one write hook, and five scripts |

## Consequences

**Positive:**
- A finished run reaches its merge, and the merge means that CI ran the product tests.

**Negative:**
- A repo with product code and no CI must add a workflow before its next archive.

**Risks:**
- `product-ci.mjs` can see a job, but not what it tests. The reviewer and the human still have to look.

## Related ADRs

- ADR-0092 - related-to: the kit that ran the trials
- ADR-0090 - amends: the limit of three review rounds
- ADR-0088 - amends: the conditions of `achieve`
- ADR-0091 - related-to: the files that the prose checks skip
