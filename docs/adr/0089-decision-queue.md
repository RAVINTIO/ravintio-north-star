---
title: "ADR 0089: Decision queue"
summary: "A stop that concerns one row waits in plan/decisions.md, and the loop goes on with each free row."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0089 - Decision queue

**Skill:** plan
**Feature:** 0000119-decision-queue
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

Each exception stop ended the loop. Most of them concern one row: a failed check, a schema change, a security finding, or a conflict with the north star. The other rows then sat idle until the human came back.

## Decision

1. Each stop has a scope. A `row` stop holds up one row, and a `loop` stop holds up all of them.
2. A row stop adds a question to `plan/decisions.md` with options and a recommendation. The row takes the status `waiting`.
3. A row names the rows it needs, as in `(needs 0000118)`. `decision-queue.mjs next` prints an answered row first, then the first free one.
4. The work of a waiting row stays on its branch. The next branch starts at the commit before that run, so the merge records travel along.
5. Only the human answers. No question gets a default answer after a wait.
6. The `loop-continue` hook blocks a row stop once while another row is free. A loop stop, a credential stop, and a second try pass.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Take the recommended option after a timeout | No row ever waits | The agent would approve its own risk | The stops exist for choices that are hard to reverse |
| Use the park command | It exists already | Its chore PR needs the human to merge it, and one park at a time is the limit | It would add a stop |
| Run a second bundle beside the blocked one | More work at once | Two active rows need worktrees, which ADR-0008 rules out | The queue needs one active row only |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One new script, a shared hook module, the stop hook, three scripts, the stop rules, and the boot template |

## Consequences

**Positive:**
- One question costs one row, and the human answers all questions in one reply.

**Negative:**
- A waiting branch falls behind `main` and can conflict when it resumes.

**Risks:**
- A row that forgets to name its needs starts too early. Its tests or its merge then show that.

## Related ADRs

- ADR-0009 - related-to: the exception stops that this ADR gives a scope
- ADR-0058 - related-to: the stop hook
- ADR-0080 - related-to: the merge records
