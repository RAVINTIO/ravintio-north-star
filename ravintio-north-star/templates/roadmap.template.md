---
title: "Roadmap"
north-star: "plan/north-star.md"
---
# Roadmap

> The agent writes this file from `plan/north-star.md` and keeps it current. The human may read it, reorder rows, or drop rows at any time. The agent reads it again before each feature pick.

## Features

Status takes `planned`, `active`, `waiting`, `shipped`, or `dropped`. A `waiting` row has a question in `plan/decisions.md`. The agent picks the first `planned` row whose needs have shipped, as in `(needs 0000118)`. Each row is a bundle of about four features, or up to ten small fixes.

| Order | Feature id | Title | Outcome towards the north star | Status | PR |
|-------|-----------|-------|-------------------------------|--------|----|
| 1 | {{0000000-kebab-name}} | {{title}} | {{O1: what this feature adds to the goal}} | planned | - |

## Outcomes

The loop sets `achieved` only when each check passes. A check is a command, or `human` when no command can decide. Write a pipe in a command as `\|`.

| Id | Outcome | Check |
|----|---------|-------|
| O1 | {{what a user can do at the end}} | {{command that fails until the outcome holds}} |

## Assumptions

- {{An assumption that is costly to reverse, and what the agent does if nobody objects.}}

## Change log

One line per change to the table after the first commit: `{ISO-8601 time}: {change} ({reason})`.

- {{time}}: roadmap written from the north star.
