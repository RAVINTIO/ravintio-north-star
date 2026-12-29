# Changelog (0000102-ignore-harness-copies, 29 Dec 2026)

**Feature:** Ignore harness copies
**Version:** 0.50.0
**PR:** [#66](https://github.com/RAVINTIO/ravintio-north-star/pull/66). The north-star skill sets the link in its post-merge commit

## What changed

- The repo and pack `.gitignore` list the folders and boot files of each common harness.
- `pipeline-reference.md` says when setup copies the list, and how to share a listed file.
- `plan/north-star.md` gains the harness ignore rule as its goal.

## Why

The human asked for git to ignore harness copies, because `ravintio-north-star/` holds the source. The list follows the `framework` pack and adds `.codex/`.

## Deviations

- The agent first planned for setup to add the lines to an existing `.gitignore`. The human then asked for the approach of `zero` and `framework`, which leaves that file alone.

## Validation results

- Full suite in a clean clone: 308 passed, 0 failed, 2 skipped.
- A live `setup.sh` run in two fixture repos matched the design.
- The agent did not run `setup.ps1`.

## Skipped phases

None
