---
title: "ADR 0087: Steered autonomy rows"
summary: "Five bundles close two gaps: one blocked item stops the whole loop, and achieved means only an empty roadmap."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0087 - Steered autonomy rows

**Skill:** north-star
**Feature:** 0000118-goal-contract
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

The human asked for a more ambitious goal: fewer interruptions, and autonomous work that is safer and has a clear purpose. The archives of this repo and two others hold 18 logged stops. They name failed CI, a refused push, a merge conflict, a missing live check, and a setting that only the human can change. Each one stopped the whole loop, also when other work was free to go on. The loop also sets `achieved` when the roadmap is empty, and no step checks the goal itself.

## Decision

1. Ship five bundles in this order: goal contract, decision queue, risk and recovery, steering and digest, and a live trial.
2. The goal contract goes first, because each later row names the outcome it serves.
3. The live trial goes last, because it tests the other four together.
4. No bundle loosens a guard on the agent's own actions.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| The three small fixes alone | One short run | The two gaps stay | The human asked for more |
| One bundle for everything | One PR | A large diff that changes the loop and its safety rules together | Too hard to review or revert |
| Fewer stops with no new checks | Less work | More unwatched work with no more proof | The human asked for safer work too |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | The loop skill, the stop rules, new scripts, and the templates |

## Consequences

**Positive:**
- The loop proves the goal, and one blocked item costs one row.

**Negative:**
- The pack gains scripts and rules that each run must read.

**Risks:**
- The agent writes a weak check and passes it. The opening brief shows each check to the human.

## Related ADRs

- ADR-0009 - related-to: the exception stops
- ADR-0010 - related-to: the loop end
- ADR-0079 - related-to: bundles and the goal queue
