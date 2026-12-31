# Changelog (0000114-language-standards, 31 Dec 2026)

**Feature:** Language standards
**Version:** 0.57.0
**PR:** [#75](https://github.com/RAVINTIO/ravintio-north-star/pull/75). The north-star skill sets the link in its post-merge commit

## What changed

- 30 placeholder files now hold library and test standards for these 15 languages:
  - C, C++, and shell
  - C#, F#, and PHP
  - Kotlin, Scala, and Swift
  - Dart, Ruby, and Elixir
  - Rust, Haskell, and R
- Each file lists its official sources and the date of the check.
- An `Avoid` cell names a library or a practice only when a source supports it.
- A pack test fails on a placeholder, a missing source, or a missing check date.
- `plan/north-star-report.md` records the two real nightly runs of row 55. The failure path exited 1, and the pass path exited 0.

## Why

The implement and validate skills read these files before a dependency choice. An empty file gave the agent no guidance.

## Deviations

- ADR-0085 now lets an `Avoid` cell name a practice that a source advises against, such as backticks in shell.
- Some concerns have no row, because no official page named a choice.

## Validation results

- Full suite in a clean clone: 456 passed, 0 failed, 2 skipped.
- A second reader checked 212 claims against the cited pages and corrected 9.

## Skipped phases

None
