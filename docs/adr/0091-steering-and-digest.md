---
title: "ADR 0091: Steering and digest"
summary: "The human steers with notes in plan/steer.md, and one command prints what waits, what to review, and what shipped."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0091 - Steering and digest

**Skill:** plan
**Feature:** 0000121-steering-and-digest
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

The human could steer only in chat, and no record showed what the agent did with a message. To learn the state, the human had to read the roadmap, the changelog, the ADRs, the archives, and the questions.

## Decision

1. `plan/steer.md` holds notes in any form. `steer.mjs` lists, adds, and closes them.
2. A phase start and the choice of the next row are the safe points. The scripts that run there print the open notes, so no extra step exists to forget.
3. `goal-check.mjs achieve` refuses while a note is open.
4. A note never lifts a Hard Limit, a guard, or the independent review. Only the human writes one.
5. `digest.mjs` prints one page from local files. It picks out high-risk bundles, deviations, and accepted or open findings.
6. `prose-check.mjs` leaves out the two files that hold the words of the human. `decision-queue.mjs ask` checks the text of the agent instead.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Read notes after each tool call | The agent reacts at once | A change in mid-edit leaves half-done work | The human can still interrupt the session |
| Read notes from GitHub issues | The human can write from any device | Anyone with access could steer the agent | A note must come from the human |
| Keep a digest file up to date | No command to run | One more record that goes stale | The command reads the source each time |
| List every ADR of the window | Nothing stays hidden | Most need no look, so the human skips the list | The page must stay short |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two new scripts, five scripts of the loop, the README, and the steps of two skills |

## Consequences

**Positive:**
- The human steers with one line and reads one page.

**Negative:**
- A note waits until the next phase starts, which can take some minutes.

**Risks:**
- A note in a pulled commit could come from someone else. The rules send such a note to the decision queue.

## Related ADRs

- ADR-0088 - related-to: the outcomes and the brief
- ADR-0089 - related-to: the questions
- ADR-0090 - related-to: the reviews that the digest lists
