---
title: "Discovery - 0000098-meter-synthetic-records"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000098-meter-synthetic-records

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000095-remeasure-run-14-2026-12-28` |
| Git pre-flight | `feat/0000098-meter-synthetic-records starts at origin/main (PR #59) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.45.0`.
- The harness writes one assistant record per tool call inside a REPL script. Each record has the model `<synthetic>`, a usage object with zero tokens, and its own message id.
- `token-meter.mjs` counts each distinct message id with a usage object, so it counts these records as responses.
- The meter prints 129 responses for 0000095. Its total of 1,008,030 tokens is correct, because each synthetic record adds zero.
- No transcript before 0000095 holds a `<synthetic>` record. The meter still prints 38 responses for 0000092, as its record does.
- `plan/token-baseline.md` holds no record for 0000095 yet. 0000096 compares with it, so the record lands in this run.
- Constraining ADRs: ADR-0036 counts each response once. ADR-0056 adds `--until`. ADR-0073 drafts the record.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: 0000097 and 0000099 stay open, because neither serves this row. Both stay uncommitted in the human's checkout.
