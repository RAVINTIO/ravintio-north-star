---
title: "ADR 0085: Sourced language standards"
summary: "Each new library standards file cites official pages with a check date, and names an avoided library only when a source supports it."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0085 - Sourced language standards

**Skill:** plan
**Feature:** 0000114-language-standards
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

15 languages had placeholder files in place of library standards. The human asked for content from official documentation. The older files, such as those for Go and Python, name no source, so nobody can check them.

## Decision

1. Each new file ends with a `## Sources` list of official pages and the date of the check.
2. Official means the language, the framework, or the library's own site or repository. A blog or a ranking site does not count.
3. An `Avoid` cell names a library only when a source shows it as deprecated, archived, or replaced, or advises against it. Otherwise it reads `N/A`.
4. The files name no exact version. `_version-policy.md` already asks for the latest stable release.
5. A second reader checks sampled claims against the cited pages.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Write from the model's knowledge | Faster | Nobody can check a claim | The human asked for official sources |
| Rank libraries by download count | A clear number | A popular library can be out of date | Counts do not show support status |
| Add sources to the older files too | One format | It doubles the bundle | The goal names the placeholder files only |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | 30 standards files and one test |

## Consequences

**Positive:**
- The human can check each choice from its source.

**Negative:**
- The files age. The check date shows by how much.
