# Design - 0000096-remeasure-run-15

## Feature
- Problem: Row 46 repeats the small run of 0000095, so the pair shows the spread. It also compares with 0000092.
- Adoption mode: standard-iterative (signal: pack source beside the 0000098 archive)
- Feature ID: 0000096-remeasure-run-15
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.46.0 to 0.47.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter a one-line change in a fresh session, so its record shows the spread against 0000095.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`. It holds the change from the baseline and from 0000092 and 0000095. Its notes compare the P0 response count with the 3 in 0000095.
- Constraints: one session in the project folder during the run.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (doc change)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The baseline file holds token counts only, never message text. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one changed line outside `plan/` and `docs/adr/`

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose meter doc gains one line.
- Data ownership: the north-star loop owns `plan/token-baseline.md`.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: one line in `ravintio-north-star/docs/token-meter.md`, and the comparison in `plan/token-baseline.md` after the merge (ADR-0039, ADR-0044, ADR-0056, ADR-0060, ADR-0073).
- Out: any further token cut.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format. Impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- The model and the tool layer differ from 0000092, but match 0000095. Likelihood: certain. Impact: medium. The record reads the spread from the pair 0000095 and 0000096 only.
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The `loop-continue` hook adds a response at a stop. Likelihood: low. Impact: low. The record names any such response.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043) and the baseline (0000044). Also the re-measures 0000092 and 0000095.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - remeasure-run | ravintio-implement | One doc line, checked by the prose check and the existing suite |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 28 Dec 2026 @ 02:13 AM UTC
