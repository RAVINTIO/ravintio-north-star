---
title: "Backlog Entry: 0000104 - merge-guard blocks read-only commands"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "hooks"
---
# Backlog Entry: 0000104 - merge-guard blocks read-only commands

**Source feature:** 0000103-build-faster

**Source phase:** P0

**Deferral source:** deliberate scope decision

**Date filed:** 2026-12-30

---

## Problem

`merge-guard.mjs` blocks any command that holds the words `gh` and `api` and the text `merge`. On 2026-12-30 it blocked two reads. One listed the pull requests of `open-api-versioning` with the `mergedAt` field. The other read the `allow_squash_merge` setting of a repo.

## Suggested Action

Let one command through when it is a `gh pr list`, `gh pr view`, or `gh run list` call with no chaining, pipe, redirect, or substitution. Let a `gh api` call through only as a GET with no method, field, or input flag. Keep both merge shapes, and add a test for each blocked form.

## Why Deferred

The hook guards the agent's own merges. The agent does not loosen a guard on its own actions, so the human makes or applies this change.
