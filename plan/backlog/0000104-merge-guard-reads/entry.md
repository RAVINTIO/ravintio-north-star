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

## Proposal

`merge-guard.patch` in this folder changes the pack hook in two ways. Plain read-only `gh` calls pass, and split merge calls no longer do. `merge-guard-reads.test.mjs` holds its tests. Feature 0000110 rebuilt the patch to close backlog 0000109. The live hook and the pack hook have no change yet.

### What the patch allows

The two squash-merge shapes stay as they are. A tripped command also passes when the whole command is one of these calls:

- `gh pr list`, `gh pr view`, or `gh run list`, with the read flags that `READ_FLAGS` lists.
- `gh api` with one REST path and these flags: `-q`, `--jq`, `-t`, `--template`, `-i`, `--include`, `--paginate`, `--slurp`, and `--silent`.

Quoted arguments work. Single quotes can hold any text on one line. Double quotes cannot hold `$`, a backtick, a backslash, or `!`.

A GET on a merge path, such as `gh api repos/{owner}/{repo}/pulls/12/merge`, now passes. It asks GitHub for the merge state of the PR and changes nothing.

### What the patch adds to the tripwire

The tripwire still reads the raw text. The patch adds two checks on the text with quotes and backslashes removed:

- The same three patterns, so `gh pr mer''ge 12` trips.
- A word scan that trips when flags alone, with their values, stand between `pr` and `merge`. An example is `gh pr -R acme/app merge 12`.

A search such as `gh pr list --search merge` does not trip the scan.

### What the patch still blocks

- Every word that starts with a hyphen and is not in the flag list. That covers each method, field, input, header, and browser flag in any spelling.
- The `graphql` endpoint, a full URL, a path with a `%` sign, and a `..` path segment.
- A chain, pipe, redirect, or substitution.
- A newline or other control character.
- A glob, brace, backslash, or comment.
- A variable assignment or another program before `gh`.
- Every other `gh` command that trips the wire.

### Known limits

- The hook does not see `gh` aliases, shell aliases, shell functions, or another `gh` on the `PATH`.
- The word rules assume bash or zsh. Another shell, such as PowerShell under Codex on Windows, can read quotes and commas differently.
- A merge call still misses the tripwire when the shell builds one of its words from other text. Examples are a variable, a substitution, a brace list, or an escape code such as `\x6d`.
- The flag lists come from the agent's knowledge of `gh`. No `gh help` output confirmed them.
- Some reads stay blocked:
  - a path with `{owner}` or `{repo}` placeholders
  - a short flag with its value attached, such as `-L5`
  - a flag value that starts with a hyphen, unless `=` joins it to a long flag
  - a read with `2>&1` or `| head` after it
  - `gh run view` and `gh repo view`

### Apply steps

Run each step from the repo root.

1. Apply the patch: `git apply plan/backlog/0000104-merge-guard-reads/merge-guard.patch`.
2. Move the test file: `mv plan/backlog/0000104-merge-guard-reads/merge-guard-reads.test.mjs ravintio-north-star/tests/`.
3. Run both test files: `node --test ravintio-north-star/tests/merge-guard.test.mjs ravintio-north-star/tests/merge-guard-reads.test.mjs`.
4. Copy the hook: `cp ravintio-north-star/hooks/enforcement/merge-guard.mjs .claude/hooks/enforcement/`. A rerun of setup does the same.
5. In `ravintio-north-star/standards/hook-enforcement.md`, add this sentence to the `merge-guard` rule: "A plain read-only `gh pr list`, `gh pr view`, `gh run list`, or `gh api` GET call also passes."
6. Delete the folder `plan/backlog/0000104-merge-guard-reads`.
7. Update the index: `node ravintio-north-star/scripts/backlog-index.mjs`.
8. Commit the changes.

### Test result

The agent ran these on 2026-12-31, on a scratch clone with the apply steps above.

| Run | Result |
|-----|--------|
| New tests, unpatched hook | 170 pass, 42 fail. The failures are 24 reads that the hook blocks and 18 split merge calls that it misses |
| New tests, patched hook | 212 pass, 0 fail |
| `merge-guard.test.mjs`, patched hook | 32 pass, 0 fail |
