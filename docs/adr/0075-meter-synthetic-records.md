---
title: "ADR 0075: Meter synthetic records"
summary: "The token meter skips the zero-token records that the harness writes."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0075 - Meter synthetic records

**Skill:** plan
**Feature:** 0000098-meter-synthetic-records
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-28

## Context

ADR-0036 counts each distinct message id with a usage object as one response. The harness now writes one assistant record per tool call inside a REPL script. Each record has the model `<synthetic>`, zero tokens, and its own message id. The meter printed 129 responses for 0000095, so its mean read far too low.

## Decision

`token-meter.mjs` skips each record whose `message.model` is `<synthetic>`. The token sums don't change.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Skip each record with zero tokens | Needs no model name | It hides a real response whose usage the harness failed to write | The model name states the cause |
| Fix the count by hand in each record | No code change | Each re-measure repeats the work | 0000096 needs the same fix |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `token-meter.mjs`, its test, and its doc |

## Consequences

**Positive:**
- The response count and the mean hold real responses in any tool layer.

**Negative:**
- A renamed synthetic model would raise the count again.

## Related ADRs

- ADR-0036 sets the count. ADR-0044 sets the mean. ADR-0073 drafts the record.
