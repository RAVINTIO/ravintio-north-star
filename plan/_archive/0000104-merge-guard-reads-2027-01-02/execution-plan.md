# Execution Plan - merge-guard-reads

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000104-merge-guard-reads
**Version:** 0.67.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-plain-reads.md](requirements/req-001-plain-reads.md) | A plain GitHub read passes the guard, and each merge outside the two shapes stays blocked. |
| [req-002-guard-texts.md](requirements/req-002-guard-texts.md) | The texts of the pack name the reads that pass. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Guard rules | `merge-guard.test.mjs`, `merge-guard-reads.test.mjs` | U1 |
| Rule text | `trimmed-text.test.mjs` | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `hooks/enforcement/merge-guard.mjs` | 9407f07 | U1 |
| `tests/merge-guard-reads.test.mjs` | new | U1 |
| `standards/hook-enforcement.md` | 073cff8 | U2 |
| `README.md` | 15113a4 | U2 |
| `docs/architecture-overview.md` | bad3f8f | U2 |
| `docs/decisions-index.md` | bad3f8f | U2 |
| `docs/adr/0094-merge-guard-reads.md` | new | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `merge-guard.mjs`, `merge-guard-reads.test.mjs` | 1 | the human applied this unit before the run | none |
| U2 | U1 | `hook-enforcement.md`, `README.md`, `docs/adr/0094-merge-guard-reads.md`, `docs/decisions-index.md`, `docs/architecture-overview.md`, `plan/backlog/` | 2 | the texts describe the hook of U1 | none |
