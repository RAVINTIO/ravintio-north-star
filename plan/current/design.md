# Design - 0000120-risk-and-recovery

## Feature
- Problem: a risky diff gets the same review as a small one, and nobody checks `main` after the merge.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000120-risk-and-recovery
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.62.0 to 0.63.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I want risky changes to stand out, so that care goes where it counts.
  - US-002: As an engineer, I want a second pair of eyes on a risky diff, so that I need not watch each merge.
  - US-003: As an engineer, I want a broken `main` to heal by itself, so that I do not wake up to it.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the two merge shapes and `merge-guard` stay as they are. A low-risk bundle pays no extra time.
- Integrations: none.

## Architecture Layer
- Latency target: the rating ends in under two seconds. The health check runs beside the next row.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The gate adds a check before the merge and removes none.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Three new scripts, a gate in the archive script, one template, and new steps in two skills.
- Data ownership: no change.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- ravintio-overrides/
- product.yml

## Scope
- In: the three requirements of row 62.
- Out: a deploy rollback, because the pack does not deploy.
- Deferred: nothing deferred.

## Assumptions
- CI runs on a push to `main`. Impact if wrong: the health check finds no run, and the agent runs the suite in a clean clone in its place.

## Risks
- The rating misses a risky change. Likelihood: medium. Impact: medium. A repo adds its own paths in `ravintio-overrides/risk-paths.txt`, and the normal P3 review still runs.
- A flaky check triggers a revert. Likelihood: medium. Impact: low. The steps rerun the failed jobs once first.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - risk-rating | ravintio-implement | Script change with tests first |
| REQ-002 - review-gate | ravintio-implement | Script change with tests first |
| REQ-003 - healthy-main | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 02:40 PM UTC
