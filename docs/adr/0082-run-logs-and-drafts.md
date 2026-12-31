---
title: "ADR 0082: Run logs and drafts"
summary: "GREEN runs the check itself, each builder logs its own markers under a lock, and a draft marks a gap in place of a stale fact."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0082 - Run logs and drafts

**Skill:** plan
**Feature:** 0000111-run-logs-and-drafts
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

In 0000105, the lead logged the markers of four subagents after its review, so each `GREEN` came one second after its `RED`. No script checked that a test ran. A draft for row 57 copied commit hashes, test counts, and `verified` outcomes from an older run.

## Decision

1. `GREEN` takes the check command after `--`, runs it with no shell, and logs the line only on exit code 0.
2. A lock folder beside the log guards each write. A writer waits up to 10 seconds, and removes a lock older than 30 seconds.
3. Each subagent logs its own `RED` and `GREEN`. The lead still logs `Done` and commits the log.
4. A docs unit needs no `RED` line, because no failing test exists for it.
5. The log scripts refuse a typed time. A date alone stays valid.
6. A draft replaces a fact it can't refresh with `{{gap: ...}}`. The confirmation, the consistency check, and the archive refuse a leftover gap.
7. `remeasure-draft.mjs` reads the roadmap to decide whether the loop ends.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Trust the agent to run the test | No new argument | The log can't show it | The markers then prove nothing |
| One log file per subagent | No lock | The lead must join the files | More steps for the same result |
| Keep the stale fact with a `Review:` line | A small change | The agent can miss the line | A gap can't pass the checks |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Eight scripts, one new shared module, and the marker rules |

## Consequences

**Positive:**
- A `GREEN` line proves that the check passed at that time.
- No report can claim an outcome from an older run.

**Negative:**
- Each `GREEN` call needs its check command.
- A draft needs more writing than before.

## Related ADRs

- ADR-0067 - extends: the marker wait
- ADR-0068 - extends: the phase drafts
- ADR-0073 - extends: the loop-end draft
- ADR-0074 - extends: the current facts in a draft
