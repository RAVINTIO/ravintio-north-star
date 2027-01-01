---
title: "Scope - decision-queue"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - decision-queue

**Feature:** 0000119-decision-queue
**Version:** 0.62.0

## In Scope

- A question for the human waits in one list, with options and a recommendation.
- The loop picks the next row that waits for nothing.
- The stop hook sends the agent on when a blocked row leaves another row free.
- A waiting row keeps its work on its branch and resumes after the answer.

## Out of Scope

- A default answer after a wait.
- Two active rows at the same time.

## Deferred

- Nothing deferred.
