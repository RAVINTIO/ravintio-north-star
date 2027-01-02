---
title: "Backlog Entry: 0000124 - merge-guard misses some merge calls"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "hooks"
---
# Backlog Entry: 0000124 - merge-guard misses some merge calls

**Source feature:** 0000104-merge-guard-reads

**Source phase:** P3

**Deferral source:** discovered mid-flight

**Date filed:** 2027-01-02

---

## Problem

The independent review of 0000104 found two gaps in `merge-guard.mjs`. Both are older than that feature.

- A redirect between `pr` and the merge word avoids the tripwire. So does a brace list or a glob inside the merge word. The hook header does not name these limits.
- The pattern that trims the command takes quadratic time on a long run of inner spaces. A command with 150,000 of them took about 8 seconds, and the hook still blocked it. The target is 1 second.

## Suggested Action

Make the tripwire read past redirects, and block a brace or glob in a command that names `gh` with `pr` or `api`. Replace the trim pattern with two index scans. Add a test for each case.

## Why Deferred

The feature shipped a patch that the human had already applied. This change needs its own design, and a new copy of the live hook.
