# Execution Plan - steering-and-digest

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000121-steering-and-digest
**Version:** 0.64.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-steering-notes.md](requirements/req-001-steering-notes.md) | The human writes a note at any time, and the agent acts on it at the next phase. |
| [req-002-own-words.md](requirements/req-002-own-words.md) | The words of the human never fail a check. |
| [req-003-digest.md](requirements/req-003-digest.md) | One command prints what shipped, what to review, and what waits. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New scripts | new `steering.test.mjs` | U1 |
| Four loop scripts | `phase-block.test.mjs`, `decision-queue.test.mjs`, `goal-check.test.mjs` | U2 |
| Skills | `trimmed-text.test.mjs`, `response-cut.test.mjs` | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/steer.mjs` | new | U1 |
| `scripts/digest.mjs` | new | U1 |
| `scripts/build-log-phase.mjs` | 3763504 | U2 |
| `scripts/decision-queue.mjs` | ffee033 | U2 |
| `scripts/goal-check.mjs` | ffee033 | U2 |
| `scripts/resume-detect.mjs` | ffee033 | U2 |
| `scripts/prose-check.mjs` | 15113a4 | U2 |
| `skills/ravintio-north-star/SKILL.md` | f7ff5b8 | U3 |
| `skills/ravintio-orchestrator/references/orchestrator-resume-detection.md` | ffee033 | U3 |
| `docs/architecture-overview.md` | f7ff5b8 | U4 |
| `docs/decisions-index.md` | f7ff5b8 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `steer.mjs`, `digest.mjs`, `steering.test.mjs` | 1 | It sets the commands that each later unit names | none |
| U2 | U1 | five scripts that the loop runs | 2 | none | none |
| U3 | U1 | two skill files, `README.md`, and one new reference | 2 | none | none |
| U4 | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0091-steering-and-digest.md` | 2 | none | none |
