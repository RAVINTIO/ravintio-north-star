# Changelog (0000121-steering-and-digest, 01 Jan 2027)

**Feature:** Steering and digest
**Version:** 0.64.0
**PR:** [#82](https://github.com/RAVINTIO/ravintio-north-star/pull/82). The north-star skill sets the link in its post-merge commit

## What changed

- `plan/steer.md` holds notes from the human in any form. `steer.mjs` lists, adds, and closes them.
- The run start, each phase start, and the choice of the next row print the open notes.
- `goal-check.mjs achieve` refuses while a note is open.
- `digest.mjs` prints what waits for the human, what is worth a look, and what shipped.
- `prose-check.mjs` leaves out the two files that hold the words of the human.

## Why

The human had to interrupt the agent to steer it, and to read five places to learn the state.

## Deviations

- The live `.claude/hooks/` copy of `prose-on-write.mjs` did not change, because the harness refuses hook copies. The human installs it with setup.

## Validation results

- Full suite in a clean clone: 530 passed, 0 failed, 2 skipped.
- The independent review took three rounds. It found 12 defects, and the agent fixed all of them.

## Skipped phases

None
