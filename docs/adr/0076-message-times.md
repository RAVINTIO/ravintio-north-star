---
title: "ADR 0076: Message times"
summary: "The Stop hook checks the time on every message of a turn, in a run and between runs."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0076 - Message times

**Skill:** plan
**Feature:** 0000100-message-times
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-28

## Context

The human wants the local time on every message (backlog 0000099). `check-reply-prefix.mjs` reads the final reply only, and only while a run is active. It also accepts a prefix with no time. In 0000096, a backtick before the time counted as a miss, and `loop-continue` blocked a valid `Blocked:` line.

The human also asked for all backlog entries, so the roadmap gains rows 47 and 48. Row 47 goes first, because row 48 adds messages that need a time.

## Decision

1. `check-reply-prefix.mjs` warns when the final reply has no time.
2. It reads the messages of the turn from the transcript. Each one needs a time within the margin of its own timestamp.
3. Between runs, the hook checks the time only, in a repo that holds `plan/north-star.md`.
4. The three Stop hooks that read a prefix ignore backticks, asterisks, and underscores around it.
5. The boot template states the rule for every message.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Block the turn on a missing time | The agent must fix it | Each block costs a response, and the message is already on screen | The north star cuts responses |
| Add a reminder to `clock-context` | The agent reads it after each tool call | It adds tokens to every tool call | The boot rule costs less |
| A new hook for mid-turn messages | One job per hook | A second transcript read, and a second copy of the clock code | One hook already holds the check |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `check-reply-prefix.mjs`, `loop-continue.mjs`, `check-reply-writing.mjs`, the boot template, and the hook docs |

## Consequences

**Positive:**
- The miss log shows how often a mid-turn message has no time.

**Negative:**
- The hook warns after the turn, so it can't correct a message.

## Related ADRs

- ADR-0058 - related-to: the `loop-continue` Stop hook
- ADR-0061 - related-to: the transcript read in `loop-continue`
