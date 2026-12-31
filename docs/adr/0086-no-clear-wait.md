---
title: "ADR 0086: No wait for a clear"
summary: "The loop never stops to ask for /clear. Each re-measure record notes how its session began, and a mean compares only with a like start."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0086 - No wait for a clear

**Skill:** plan
**Feature:** 0000117-no-clear-wait
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-31

## Context

ADR-0047 starts each re-measure after `/clear`, and only the human can run that command. ADR-0057 therefore ends the turn with a question before each re-measure row. On 2026-12-31 the run waited 1 hour and 48 minutes for the answer. The human then asked the agent not to wait, and approved this change.

## Decision

1. The loop never stops to ask for `/clear`. A re-measure row starts in the same session.
2. Each re-measure record notes how its session began.
3. A mean or a total compares only with a record that began the same way. The response count compares in every case.
4. This replaces decision 1 of ADR-0047, decision 2 of ADR-0057, and the same stop in ADR-0058, ADR-0060, and ADR-0063.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Keep the stop | Each mean compares | The run waits for the human | The human asked for no wait |
| Run the re-measure in a headless session | A clean start with no human step | A second session needs its own permissions, and the meter counts both | More risk than the figure is worth |
| Drop re-measure rows | No wait | No record of token use | The human did not ask for that |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Step 3 of the loop skill, the meter doc, and one test |

## Consequences

**Positive:**
- The loop runs to the end of the roadmap with no routine stop.

**Negative:**
- A re-measure late in a long session has a high mean that does not compare with a clean one.

**Risks:**
- A reader compares two unlike means. Each record notes its start to prevent that.

## Related ADRs

- ADR-0047 - related-to: the clean start that this ADR no longer requires
- ADR-0057 - related-to: the stop that this ADR removes
- ADR-0058 - related-to: the hook, which does not change
