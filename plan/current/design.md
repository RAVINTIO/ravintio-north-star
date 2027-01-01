# Design - 0000122-live-trial

## Feature
- Problem: no run has shown that the new rules work in a new repo, and the first row of a new repo fails.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000122-live-trial
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.64.0 to 0.65.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I want the first run in a new repo to work, so that I can trust the pack from the start.
  - US-002: As an engineer, I want to try the loop on a toy project first, so that I see how it behaves.
  - US-003: As an engineer, I want a verdict that I can check, so that I need not read the transcript.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the kit contacts no network, and it never starts a session itself. `merge-guard` stays as it is.
- Integrations: none.

## Architecture Layer
- Latency target: the kit sets up a sample repo in under 30 seconds.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The stand-in reaches no real GitHub, and the sample repo names an owner that GitHub does not allow.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Two new scripts, three fixes, and one reference.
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
- In: the three requirements of row 64.
- Out: the unattended run itself, which waits for the human as row 65.
- Deferred: nothing deferred.

## Assumptions
- The stand-in merges as GitHub does. Impact if wrong: row 65 stops at its first merge, and the record shows it.

## Risks
- The judge passes a run that did not work. Likelihood: low. Impact: high. It runs the sample tests in a fresh clone, and it reads the state that the stand-in wrote.
- The kit drifts from the loop. Likelihood: medium. Impact: low. A test sets it up in each suite run.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - first-row | ravintio-implement | Script change with tests first |
| REQ-002 - trial-kit | ravintio-implement | Script change with tests first |
| REQ-003 - trial-verdict | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 03:28 PM UTC
