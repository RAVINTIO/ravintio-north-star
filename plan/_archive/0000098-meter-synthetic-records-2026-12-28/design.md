# Design - 0000098-meter-synthetic-records

## Feature
- Problem: `token-meter.mjs` counts zero-token `<synthetic>` records as responses. It prints 129 responses for 0000095, so the count and the mean are wrong.
- Adoption mode: standard-iterative (signal: pack source beside the 0000095 archive)
- Feature ID: 0000098-meter-synthetic-records
- Discovery: see `plan/current/discovery.md`
- Track: light. The change edits one script and its test, and adds no component or schema.
- Version: 0.45.0 to 0.46.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter a run in any tool layer, so its response count holds real model responses only.
- Acceptance criteria confirmed: 3
  - AC-1: `token-meter.mjs` skips each record whose model is `<synthetic>`, and its token sums stay the same.
  - AC-2: The meter prints the same numbers as before for 0000092, and the full suite passes.
  - AC-3: `plan/token-baseline.md` and `plan/north-star-report.md` hold the 0000095 record, metered with the fixed script.
- Constraints: none.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (local script)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script reads local transcripts and prints counts only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `token-meter.mjs` skips synthetic records.
- Data ownership: the north-star loop owns `plan/token-baseline.md` and `plan/north-star-report.md`.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the skip in `token-meter.mjs`, its test, the meter doc, ADR-0075, and the 0000095 record.
- Out: a count of tool calls per response.
- Deferred: nothing deferred.

## Assumptions
- Every synthetic record names the model `<synthetic>`. Impact if wrong: the count reads high again, as in 0000095.

## Risks
- A later harness version renames the synthetic model. Likelihood: low. Impact: medium. A response count far above the tool calls in the session shows it.

## Dependencies
- Upstream: `token-meter.mjs` (ADR-0036) and `remeasure-draft.mjs` (ADR-0073).
- Downstream: 0000096 compares with the 0000095 record.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - skip synthetic records | ravintio-implement | One condition, one test, and one record |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 28 Dec 2026 @ 02:04 AM UTC
