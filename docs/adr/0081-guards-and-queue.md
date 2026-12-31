---
title: "ADR 0081: Guards and goal queue"
summary: "The merge-guard proposal also reads text without quotes or backslashes. The goal move shares one outline, and the run start warns about the commit email."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0081 - Guards and goal queue

**Skill:** plan
**Feature:** 0000110-guards-and-queue
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

Backlog 0000109 shows merge calls that pass `merge-guard`, because the hook reads the raw text. Backlog 0000106 shows two faults in `goal-next.mjs`. GitHub can also reject a push that exposes a private commit email.

## Decision

1. The proposal keeps the raw tripwire and runs it again on the text with quotes and backslashes removed.
2. A word scan trips when flags alone stand between `pr` and `merge`. A search for the word `merge` does not trip it.
3. The proposal stays one patch in backlog 0000104. The human applies it.
4. `goal-next.mjs` imports the outline of `north-star-update.mjs`, so both scripts agree on fences.
5. `goal-next.mjs` refuses a file whose code fence has no end. Exit code 3 would tell the loop that the queue is empty.
6. `run-start.mjs` warns about the commit email and does not refuse. The script cannot read the privacy setting of the account.
7. The warning never prints the address.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Trip on `pr` and `merge` anywhere | A short rule | It blocks many reads | The human asked for fewer blocked reads |
| A full shell parser | It covers variables too | It adds much code to a guard | The hook must stay small |
| Refuse the start on a public email | No late push failure | It stops accounts that allow the address | A warning is enough |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Three scripts, one reference, and the proposal |

## Consequences

**Positive:**
- One patch closes both `merge-guard` entries.
- A goal move changes only the lines it moves.

**Negative:**
- The live hook misses split merge calls until the human applies the patch.
- A merge call built from a shell variable still passes the proposed hook.

## Related ADRs

- ADR-0007 - related-to: the allowed merge shapes
- ADR-0079 - related-to: the goal queue
- ADR-0080 - extends: the `merge-guard` proposal
