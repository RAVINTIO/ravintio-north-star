# Execution Plan - language-standards

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000114-language-standards
**Version:** 0.57.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-sourced-standards.md](requirements/req-001-sourced-standards.md) | The 30 placeholder files hold sourced library standards. |
| [req-002-nightly-record.md](requirements/req-002-nightly-record.md) | The report holds the result of the real nightly runs. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Standards files | new `library-standards.test.mjs` | U1 to U6 |
| Report and decisions index | none found | U7 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `tests/library-standards.test.mjs` | new | U1 |
| `standards/library-standards/{language}/prefer-avoid.md` | 15113a4 | U2 to U6 |
| `standards/library-standards/{language}/test-frameworks.md` | 15113a4 | U2 to U6 |
| `plan/north-star-report.md` | 25ed066 | U7 |
| `docs/decisions-index.md` | 25ed066 | U7 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `library-standards.test.mjs` | 1 | none | none |
| U2 | none | the files for `c`, `cpp`, `shell` | 1 | none | none |
| U3 | none | the files for `csharp`, `fsharp`, `php` | 1 | none | none |
| U4 | none | the files for `kotlin`, `scala`, `swift` | 1 | none | none |
| U5 | none | the files for `dart`, `ruby`, `elixir` | 1 | none | none |
| U6 | none | the files for `rust`, `haskell`, `r` | 1 | none | none |
| U7 | none | `plan/north-star-report.md`, `docs/decisions-index.md` | 1 | none | none |
