# Design - 0000117-no-clear-wait

## Feature
- Problem: The loop stops before each re-measure row and waits for the human to run `/clear`. On 2026-12-31 that wait took 1 hour and 48 minutes.
- Adoption mode: standard-iterative (signal: pack source beside the 0000116 archive)
- Feature ID: 0000117-no-clear-wait
- Discovery: see `plan/current/discovery.md`
- Track: light. The run adds no component, no schema, and no change to access rules.
- Version: 0.59.0 to 0.60.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I leave the loop alone, so that a re-measure row starts without a step from me.
- Acceptance criteria confirmed: 3
  - AC-1: Step 3 of the `ravintio-north-star` skill tells the agent never to stop for `/clear`.
  - AC-2: `token-meter.md` asks each re-measure to note how its session began, and says which figures compare.
  - AC-3: The full suite passes.
- Constraints: the `loop-continue` hook keeps its code.
- Integrations: none.

## Architecture Layer
- Latency target: 0 minutes of wait for the human before a re-measure row
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. Data classification: public.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: two rule texts, one test, and the ADR records

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose loop skill and meter doc change.
- Data ownership: no change.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the Step 3 rule, the meter doc rules, the test, and ADR-0086.
- Out: a change to the `loop-continue` hook, and a new re-measure.
- Deferred: nothing deferred.

## Assumptions
- The human accepts a mean that does not compare with a record from a clean session. Impact if wrong: the human runs `/clear` by choice.

## Risks
- A long session raises the mean of a re-measure. Likelihood: high. Impact: low. The record notes how the session began, and the response count still compares.

## Dependencies
- Upstream: none.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - no-clear-wait | ravintio-implement | Rule text with a test first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 08:28 PM UTC
