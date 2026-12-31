---
title: "Discovery - 0000112-earlier-checks"
summary: "Raw discovery-pass findings: what the orchestrator knew before the self-check began."
---
# Discovery - 0000112-earlier-checks

> Raw findings only. Decisions belong in `design.md`, the audit trail in `build-log.md`.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000111-run-logs-and-drafts-2026-12-31` |
| Git pre-flight | `feat/0000112-earlier-checks holds origin/main (PR #72) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` and `ravintio-north-star/component.yml` read `0.54.0`.
- All five items still apply to the current code:
  - No script prints the room left under a size cap. The overview passed its cap in both runs of 2026-12-31.
  - The 11 skill bodies hold 62,013 of 62,100 characters. The overview is within a few words of its 800-word cap.
  - The six main bodies hold 46,588 of 53,286 characters, so that cap has room.
  - No plan step lists the overview or the decisions index. The ship check finds a missed doc only at the end of P2.
  - The implement skill does not name `prose-check.mjs check --files`.
  - `token-meter.mjs` counts tokens per phase and never per source.
- Constraining ADRs: ADR-0043 and ADR-0046 set the caps, and ADR-0036 sets the meter.
- Repo instructions (`ravintio-overrides/instructions/`): `pack-version.md`.
- Backlog: 0000104 is open and waits for the human.
