---
title: "Backlog Entry: 0000109 - merge-guard misses a split merge call"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "hooks"
---
# Backlog Entry: 0000109 - merge-guard misses a split merge call

**Source feature:** 0000105-self-applied-speed

**Source phase:** P2

**Deferral source:** discovered mid-flight

**Date filed:** 2026-12-31

---

## Problem

The tripwire in `ravintio-north-star/hooks/enforcement/merge-guard.mjs` reads the raw command text. A shell joins quoted parts of a word, so the raw text can differ from what `gh` receives. The hook exits 0 for each of these forms, so none of them needs an allowed shape:

- `gh pr "merge" 12 --merge --admin`
- `gh pr mer''ge 12 --merge`
- `gh pr -R acme/app merge 12 --merge`
- `gh api -XPUT repos/acme/app/pulls/12/mer''ge`
- `gh api -XPOST repos/acme/app/mer''ges -f base=main -f head=x`

A test passed each text to a copy of the hook on 2026-12-31. No `gh` command ran. The patch in backlog 0000104 does not change the result.

## Suggested Action

Run the tripwire a second time on the text with quotes and backslashes removed. Trip on `pr` and `merge` when flags stand between them. Add a test for each form above.

## Why Deferred

Feature 0000105 leaves the live `merge-guard` unchanged. The fix needs its own design, because a wider tripwire blocks more reads.
