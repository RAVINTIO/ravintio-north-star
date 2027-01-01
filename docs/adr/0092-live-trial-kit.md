---
title: "ADR 0092: Live trial kit"
summary: "A kit sets up a sample repo with a local stand-in for GitHub and judges the run. The human starts the session."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0092 - Live trial kit

**Skill:** plan
**Feature:** 0000122-live-trial
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

The goal asks for proof that the loop builds an application with no wait for the human. The harness refused to let the agent start a second session with no human and its own budget. The agent then ran the loop by hand in a scratch repo, and found three defects that hit every new repo.

## Decision

1. `trial.mjs setup` makes the sample repo and prints the command that starts the session. It never runs that command.
2. `trial-gh.mjs` stands in for `gh`. It serves the calls of the loop from a bare repo and a state file.
3. `trial.mjs judge` reads the repo, the state of the stand-in, and the result of the session. It writes one record with six points.
4. O5 passes only with a record in which each point holds. A unit test of the kit does not count.
5. The unattended run is a row of its own, and it waits for the human.
6. `run-start.mjs` accepts an empty `plan/current/`, the `pre-push` hook passes the first push, and `ship-draft.mjs` writes the id once.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Count the hand run as the trial | O5 passes now | The agent made each step itself, so nothing shows that a session goes on alone | It would claim more than it proves |
| Use a subagent for the trial | No second session | It is the refused action in another form | The human decides on an unattended run |
| Use a real GitHub repo | The same checks as in real use | It needs a new public or private repo on the account of the human | The stand-in covers the calls that the loop makes |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two new scripts, one hook, two scripts of the loop, and the README |

## Consequences

**Positive:**
- A new repo works from its first row, and anyone can try the loop on a toy project.

**Negative:**
- O5 stays open until the human allows the run.

**Risks:**
- The stand-in can differ from GitHub. Row 65 and the real runs of this repo each cover a part of that gap.

## Related ADRs

- ADR-0088 - related-to: the outcome checks
- ADR-0089 - related-to: the question that waits
- ADR-0090 - related-to: the health check that the stand-in serves
