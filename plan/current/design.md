# Design - 0000103-build-faster

## Feature
- Problem: the process costs more hours than the coding, so products take too long to build.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000103-build-faster
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle changes pack rules, one check, and two small scripts.
- Version: 0.50.0 to 0.51.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I get several features from one branch and one PR, so that each one costs less process.
  - US-002: As the human, I queue goals, so that the loop never waits for the next one.
  - US-003: As the human, I see the hours from start to merge, so that I know whether builds get faster.
- Acceptance criteria confirmed: 11, in the requirement files
- Constraints: one branch in the main folder, with no worktrees.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. Data classification: internal. `merge-guard` stays as it is.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none. Token use does not limit a run.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Its rules, templates, one check, and two new scripts change.
- Data ownership: no data changes.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- plan/
- docs/
- product.yml

## Scope
- In: Bundles, subagents on one branch, the goal queue, fewer records, advisory markers, CI lanes, and the lead-time script.
- Out: Any change to `merge-guard`. Any change to the CI of another repo.
- Deferred: the read-only pass in `merge-guard`, as backlog 0000104.

## Assumptions
- One roadmap row can hold a bundle. Impact if wrong: the scripts need support for several active rows.

## Risks
- A failed check in a bundle holds back every feature in it. Likelihood: medium. Impact: low. One commit per feature shows the cause.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the rules at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - bundles | ravintio-implement | Rules with a test first |
| REQ-002 - goal-queue | ravintio-implement | One script with a test first |
| REQ-003 - lead-time | ravintio-implement | One script with a test first |
| REQ-004 - lean-records | ravintio-implement | Two checks and their rules, with tests first |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: no // Date and Time confirmed: {DD MMM YYYY} @ {HH:MM AM/PM} {timezone abbreviation}
