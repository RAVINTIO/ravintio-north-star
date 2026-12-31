---
title: "ADR 0083: Earlier checks"
summary: "One script holds the size caps and warns at the run start. The plan check names each living doc that a change triggers, and the meter ranks token sources."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0083 - Earlier checks

**Skill:** plan
**Feature:** 0000112-earlier-checks
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

The overview passed its 800-word cap in two runs on 2026-12-31. The agent saw the cap only after the edit. The skill bodies held 62,013 of 62,100 characters, so one new sentence could fail the suite. The token meter named the phase that cost most, but not the cause.

## Decision

1. `size-caps.mjs` holds each skill and boot cap, and reads each word limit from `docs/manifest/`. The size tests import the caps from it.
2. `run-start.mjs` prints a `Size:` line for each text with less than 5% room.
3. The skill bodies and the overview shrink to leave at least 5% room. The caps stay the same.
4. `consistency-check.mjs` reads the `update_when` globs. It reports each doc that a planned file triggers and the plan does not name.
5. `token-meter.mjs --sources` ranks sources by carried tokens. A source counts its size once for each later response that reads it again.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A hook that blocks an edit over a cap | No text passes a cap | A move between two files fails halfway | The run start and the tests cover it |
| Raise the caps | No trim | Every response reads more text | The goal cuts tokens |
| Rank sources by size alone | Less code | An early text costs more than a late one | The rank would mislead |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One new script, three changed scripts, and shorter skill text |

## Consequences

**Positive:**
- The agent sees a tight cap before the first edit.
- The plan names each doc that the ship check asks for.

**Negative:**
- The token figures per source are estimates, at four characters for one token.
