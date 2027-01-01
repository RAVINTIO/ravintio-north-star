# Design - 0000123-unattended-trial

## Feature
- Problem: a rule on records stops a finished run, and a green check can say nothing about the product.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000123-unattended-trial
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.65.0 to 0.66.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I want finished work to merge, so that no rule on records wakes me up.
  - US-002: As an engineer, I want small findings settled without me, so that I decide only what matters.
  - US-003: As an engineer, I want `main` to tell the truth, so that I can read the state in one place.
  - US-004: As an engineer, I want to write my goal in my own words, so that the pack never argues about style.
  - US-005: As an engineer, I want a green check to cover my product, so that a merge with no human is safe.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the agent loosens no guard apart from the review limit, which the human approved. `merge-guard` stays as it is.
- Integrations: none.

## Architecture Layer
- Latency target: the commit check adds under 200 ms to a commit.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The new checks only refuse more. The review gate still needs a clear verdict.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One new script, changes to five scripts and two hooks, and four references.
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
- In: the five requirements of row 65.
- Out: `merge-guard`, which waits for the human in backlog 0000104, and trials against real GitHub.
- Deferred: nothing deferred.

## Assumptions
- A repo with files under `src/` has product tests to run in CI. Impact if wrong: the archive stops once, and its message names the step that fixes it.

## Risks
- The CI check refuses a repo whose tests run elsewhere. Likelihood: medium. Impact: low. It accepts any workflow apart from the one of the pack, and the config files of four other CI hosts.
- More review rounds could hide a review that goes nowhere. Likelihood: low. Impact: medium. A finding that comes back three times still stops the row.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - phase-commits | ravintio-implement | Script change with tests first |
| REQ-002 - review-rounds | ravintio-implement | Script change with tests first |
| REQ-003 - closed-rows | ravintio-implement | Script change with tests first |
| REQ-004 - human-goal | ravintio-implement | Script change with tests first |
| REQ-005 - product-ci | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 09:15 PM UTC
