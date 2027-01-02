---
title: "ADR 0094: Plain reads pass the merge guard"
summary: "The guard lets a closed list of read-only GitHub calls through, and it catches merge calls with split words."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0094 - Plain reads pass the merge guard

**Skill:** plan
**Feature:** 0000104-merge-guard-reads
**Component:** ravintio-north-star
**Decided by:** human
**Date:** 2027-01-02

## Context

`merge-guard` blocked each command that names `gh`, `api`, and `merge`, also when the command only read data. It refused harmless reads in six of the eleven trials. It also missed a merge call with quotes inside a word.

## Decision

1. A command that trips the guard passes when it is one `gh pr list`, `gh pr view`, `gh run list`, or `gh api` GET call, with flags from a closed list.
2. A chain, a pipe, a redirect, a substitution, a write flag, and the `graphql` endpoint stay blocked.
3. The guard also checks the text with quotes and backslashes removed, so split merge calls trip it.
4. The two squash-merge shapes stay as they are.
5. The human applied the change to the hook on 2027-01-02, because the hook limits the agent. The agent wrote the texts around it.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Keep the guard as it was | No new path through the guard | Reads stop the work, and split merge calls pass | It costs work and misses merges |
| Block only a list of known writes | Short rule | A write that the list does not name passes | The guard must fail closed |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One enforcement hook and its tests |

## Consequences

**Positive:**
- The four listed reads pass when they run alone, and the guard catches more merge calls.

**Negative:**
- Other reads that name a merge stay blocked. Examples are a read with a pipe or a redirect, `gh repo view`, and a path with an `{owner}` placeholder.

**Risks:**
- The guard sees no alias and no word that the shell builds from a variable, a brace list, or a glob. A redirect inside the call also hides a merge. The guard missed these before too, and backlog 0000124 holds the fix.

## Related ADRs

- ADR-0081 - related-to: the proposal that the human applied
- ADR-0093 - amends: its decision 6 left the guard as it was
