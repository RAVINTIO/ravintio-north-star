---
title: "Backlog Entry: 0000106 - goal-next reads fences and rewrites line endings"
summary: "goal-next.mjs can put a goal inside a code fence and turns CRLF into LF."
status: "open"
priority: "low"
theme: "north-star"
---
# Backlog Entry: 0000106 - goal-next reads fences and rewrites line endings

**Source feature:** 0000105-self-applied-speed

**Source phase:** P2

**Deferral source:** discovered mid-flight

**Date filed:** 2026-12-31

---

## Problem

`ravintio-north-star/scripts/goal-next.mjs` has two faults.

- It treats a `## ` line inside a code fence as a heading. If the `## Goal` section holds such a fence, the `Then:` line lands inside the fence.
- It replaces every CRLF with LF before it writes. A move on a CRLF file changes every line.

A run on a temporary north star with CRLF endings and a fence showed both faults.

## Suggested Action

Skip fenced lines when the script looks for headings, and keep the line endings of the file. `north-star-update.mjs` already does both.

## Why Deferred

Feature 0000105 does not change the goal move.
