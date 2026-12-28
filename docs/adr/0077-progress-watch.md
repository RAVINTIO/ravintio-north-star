---
title: "ADR 0077: Progress watch"
summary: "One script prints each progress event of a feature once, and the orchestrator relays it for a background run."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0077 - Progress watch

**Skill:** plan
**Feature:** 0000101-progress-watch
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-28

## Context

A consuming repo runs each feature in a background subagent, so the human hears nothing for one to three hours. The orchestrator there wrote a watch by hand (backlog 0000097). That watch expired after 30 minutes, repeated its baseline after a restart, and mixed in other pull requests.

## Decision

1. `progress-watch.mjs` prints one line per phase change, pull request change, push, and check result.
2. It reads the pull requests of one feature branch only.
3. The caller names a state file. A restart with the same file prints new events only.
4. The first start prints one line with the current state.
5. The script ends when the pull request merges.
6. The orchestrator starts the watch when a feature runs in a background subagent. An inline run needs none, because each phase reply reports it.
7. The line for a failed check names the command that reads its log. The orchestrator reads the failing tests and judges the cause.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Start the watch for every feature | One rule | Each line costs a response, and an inline run already reports its phases | The north star cuts responses |
| A default state file in the temp folder | One flag fewer | Another user on a shared host can plant the file | The caller has a private scratch folder |
| Add a watch mode to `ci-wait.mjs` | No new script | That script waits for one commit and ends with a verdict | The two jobs differ |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Gains `scripts/progress-watch.mjs` and a section in the dispatch reference |

## Consequences

**Positive:**
- The human sees each step of a long background run.

**Negative:**
- Each relayed line costs the orchestrator one response.

## Related ADRs

- ADR-0025 - related-to: the API pattern of `ci-wait.mjs`
- ADR-0061 - related-to: the subagent wait
