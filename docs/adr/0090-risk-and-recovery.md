---
title: "ADR 0090: Risk and recovery"
summary: "A script rates each diff. A high-risk one needs a clear review from a fresh context, and a merge that breaks main gets a revert PR."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0090 - Risk and recovery

**Skill:** plan
**Feature:** 0000120-risk-and-recovery
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2027-01-01

## Context

The agent merges its own work with no human gate (ADR-0007). The same context wrote and reviewed each diff. In 0000119 a fresh reviewer found 7 defects that the lead had missed. The loop also never read the checks of `main` after a merge.

## Decision

1. `risk-rate.mjs` rates a diff by what it touches. High covers schema, sign-in, money, delivery, guards, dependencies, weaker tests, and more than 1,000 changed code lines.
2. A repo adds its own paths in `ravintio-overrides/risk-paths.txt`. It cannot remove one.
3. A high-risk diff needs a clear verdict from a subagent with a fresh context. A hash ties the verdict to the code, so a later change makes it stale.
4. `run-archive.mjs` runs the gate, so no run reaches its PR without it.
5. After each merge, `main-health.mjs` compares the checks of the merge with those of its parent. It runs beside the next row.
6. `revert-merge.mjs` takes the code of a bad merge back in one commit, and keeps the records and the version. It refuses a merge with a migration.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Review each diff with a fresh context | Nothing slips through | Two to five minutes more for each small change | The time belongs where the risk is |
| Ask the human to approve a high-risk diff | A person decides | A stop for each sign-in or dependency change | The human asked for fewer interruptions |
| Put the gate in `merge-guard` | The hook sees each merge | It changes the guard on the merges of the agent | The goal leaves that guard to the human |
| Fix forward in place of a revert | No lost work | `main` stays broken for as long as the fix takes | A revert is known to work |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Three new scripts, the archive script, one template, and the steps of two skills |

## Consequences

**Positive:**
- A risky diff gets a second reader, and a bad merge does not stay on `main`.

**Negative:**
- A high-risk bundle takes a few minutes longer.

**Risks:**
- A subagent shares the blind spots of the model that wrote the code. The order to prove each finding lowers that risk and does not remove it.

## Related ADRs

- ADR-0007 - related-to: the merge by the agent
- ADR-0008 - related-to: the hotfix branch
- ADR-0089 - related-to: the stop scope
