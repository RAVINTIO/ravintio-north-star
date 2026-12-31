# Design - 0000115-remeasure-run-16

## Feature
- Problem: Row 57 repeats the small run after `/clear`, after rows 52 to 56. The last re-measure came before row 47, so the record covers rows 47 to 56.
- Adoption mode: standard-iterative (signal: pack source beside the 0000114 archive)
- Feature ID: 0000115-remeasure-run-16
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.57.0 to 0.58.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter a one-line change in a fresh session, so its record shows the spread against 0000096.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`. It holds the change from the baseline and from 0000095 and 0000096. Its notes compare the P0 response count with the 3 in 0000096.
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
- Ten rows landed since 0000096, so the record cannot credit one row with a change. Likelihood: certain. Impact: medium. The record names rows 47 to 56 as a block.
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The `loop-continue` hook adds a response at a stop. Likelihood: low. Impact: low. The record names any such response.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` and the baseline in `plan/token-baseline.md`. Also the re-measures 0000095 and 0000096.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - remeasure-run | ravintio-implement | One doc line, checked by the prose check and the existing suite |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 09:18 AM UTC
