---
title: "ADR 0074: P0 fresh facts"
summary: "The P0 draft takes the comparison runs and the P0 target from plan/token-baseline.md."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0074 - P0 fresh facts

**Skill:** plan
**Feature:** 0000094-p0-fresh-facts
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-13

## Context

`p0-draft.mjs` drafts a re-measure run from the last like run. In 0000092 it copied 9 stale facts from 0000089, and P0 took 16 responses against 12 in 0000089. The stale facts took four shapes:

- a list of re-measure ids
- a list of re-measure mean bullets
- a single mention of the like run's comparison run
- the P0 response count of that run

Each fact sits in `plan/token-baseline.md`. ADR-0073 sets the comparison runs to the baseline and the last two re-measures.

## Decision

1. `run-facts.mjs` exports `remeasures(root)`. It lists each `## Re-measure:` section in file order. Each entry holds these facts:
   - the id
   - the mean per response
   - the P0 response count
2. `p0-draft.mjs` swaps a list of two or more ids for the last two re-measures. Every id in the list must name a re-measure section.
3. It swaps a run of mean bullets, one `` `{id}`: {mean} `` line per run, for bullets of the last two re-measures.
4. It swaps each other mention of the like run's comparison run for the last re-measure. The comparison run is the last re-measure before the like run's own section.
5. On a line that names P0 and that run, it swaps the old P0 count for the new one.
6. The swaps run for every phase the script drafts. Without `plan/token-baseline.md`, no swap runs.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Print the facts and let the agent edit | No parsing of prose | It keeps the response cost that the row aims to cut | The north star asks the draft to take the facts |
| Draft re-measure runs from a template with fields | Exact fields | A new template for one row type, and every earlier run drafts from prose | The swaps cover the four shapes in 0000092 |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `p0-draft.mjs`, `run-facts.mjs`, and one test file |

## Consequences

**Positive:**
- A re-measure draft names the current comparison runs and P0 target.

**Negative:**
- A count in free prose, such as "All seven", still needs a hand edit.

## Related ADRs

- ADR-0062 sets the draft. ADR-0066 sets `run-facts.mjs`. ADR-0068 adds the P1 and P3 drafts.
- ADR-0073 sets the comparison runs.
