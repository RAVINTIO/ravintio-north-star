---
title: "ADR 0078: Ignore harness copies"
summary: "The repo and pack .gitignore list every harness folder and boot file, and setup leaves an existing .gitignore alone."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0078 - Ignore harness copies

**Skill:** plan
**Feature:** 0000102-ignore-harness-copies
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-29

## Context

`ravintio-north-star/` holds the source of each skill, hook, and boot file. Setup generates the harness copies from it. The human asked for git to ignore those copies for every harness, with the approach of the `zero` and `framework` packs. The `.gitignore` here named the Claude Code copies only.

## Decision

1. The repo and pack `.gitignore` list the harness paths of the `framework` pack.
2. The list adds `.codex/`, because the `zero` setup for Codex writes it.
3. Git still tracks `.claudeignore` and `plan/state/`. The human settled the first, and the second is the one shared record of the setup flags.
4. If a repo has its own `.gitignore`, setup adds the run-file lines only.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Setup adds the harness lines to an existing `.gitignore` | Every repo ignores the copies | It would ignore files that a repo tracks on purpose, and CI would then fail | Decision 0360 of the `zero` pack rejected it |
| List the Claude Code paths only | Matches the `zero` pack | A copy from another harness can reach a commit | The human asked for every harness |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Its `.gitignore` gains the harness list |

## Consequences

**Positive:**
- No harness copy reaches a commit in this repo or in a new repo.

**Negative:**
- A repo that already has a `.gitignore` adds the lines by hand.
- A repo that shares its own `AGENTS.md` needs a negation rule.

## Related ADRs

- ADR-0018 - related-to: the run-file ignore lines
