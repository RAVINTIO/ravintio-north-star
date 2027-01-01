---
title: "ADR 0088: Goal contract"
summary: "Each goal has outcomes with checks that a script runs, and the loop reports achieved only when no check fails."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0088 - Goal contract

**Skill:** plan
**Feature:** 0000118-goal-contract
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

The loop set `achieved` when no roadmap row was open. An empty roadmap shows that the work ended, and it does not show that the goal holds. The human also saw the plan only if they opened the roadmap.

## Decision

1. Each goal has outcomes with an id, a sentence, and a check. The check is a shell command, or `human` when no command can decide.
2. The human may write outcomes in the north star. Otherwise the agent writes them in the roadmap.
3. Each open row names the outcome it serves. `goal-check.mjs lint` finds a row or an outcome with no link, and a check that proves nothing.
4. `goal-check.mjs achieve` sets the status. An outcome that reads `human` does not hold it back, and the report lists it as unproven.
5. The loop prints one opening brief per goal and never waits for a reply.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Ask the human to approve the outcomes | The human agrees first | One more stop at the start of each goal | The human asked for fewer interruptions |
| Let a model judge each outcome | It covers taste and wording | It can pass its own work | A command gives the same answer twice |
| Hold `achieved` back for a `human` outcome | Nothing unproven passes | The loop waits at the end | The report names it, so the human can still object |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One new script, the loop skill, two references, and two templates |

## Consequences

**Positive:**
- `achieved` now means that the checks passed.

**Negative:**
- Each goal needs a few more lines before its first row.

**Risks:**
- The agent can write a weak check. The lint refuses a trivial one, and the brief shows the rest to the human.

## Related ADRs

- ADR-0010 - related-to: the loop end that this ADR extends
- ADR-0079 - related-to: the goal queue
- ADR-0082 - related-to: the draft gaps
