---
title: "ADR 0079: Build faster"
summary: "A roadmap row holds a bundle, goals queue, light runs write fewer records, and a script measures lead time."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0079 - Build faster

**Skill:** plan
**Feature:** 0000103-build-faster
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-30

## Context

The logs of nine projects show that the process costs more hours than the coding. Each small feature ran five phases and its own PR. The human asked for faster builds, approved the list of changes, and ruled out worktrees.

## Decision

1. A roadmap row is a bundle of about four features, or up to ten small fixes. One id, branch, log, archive, and PR serve the bundle.
2. Subagents build the features of a bundle in parallel on that branch. Each one writes its own files, and one lead commits.
3. PR checks hold the essential suites. Mutation, soak, and load suites run nightly.
4. `goal-next.mjs` starts the next entry of `## Next goals`, so the loop stops only when the queue is empty.
5. A light run needs no story map, risk register, glossary, or separate verification report.
6. `build-log-check.mjs` reports batched markers as a note. A record-keeping fault is not an exception stop.
7. `lead-time.mjs` prints the hours from start to merge, and the goal report holds its output.
8. A new north star defaults to the speed `fast`.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Several active roadmap rows | Each feature keeps its own log | Every run script must handle several logs | One row per bundle needs no script change |
| One worktree per feature | Full isolation | Branches conflict at the merge | The human ruled out worktrees |
| Remove the batched-marker check | Less code | The log loses a useful signal | A note keeps the signal and stops nothing |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Its loop rules, light run, two checks, templates, and two new scripts change |

## Consequences

**Positive:**
- A bundle pays for one set of phases, one CI run, and one merge.

**Negative:**
- A failed check holds back the whole bundle until the fix lands.
- A reader sees batched markers only in the output of the check.

## Related ADRs

- ADR-0058 - related-to: the hook that keeps the loop going
- ADR-0072 - extends: the light run
