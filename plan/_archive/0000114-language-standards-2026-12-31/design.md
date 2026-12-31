# Design - 0000114-language-standards

## Feature
- Problem: 30 library standards files hold a placeholder, so the agent picks a library in those 15 languages with no guidance.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000114-language-standards
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.56.0 to 0.57.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I read a preferred library for each common concern in 15 more languages, so that I choose from sourced guidance.
  - US-002: As the human, I read the result of the real nightly runs, so that I know both paths work.
- Acceptance criteria confirmed: in the requirement files
- Constraints: each file names official documentation for its choices, and no file quotes a source at length.
- Integrations: none.

## Architecture Layer
- Latency target: the new test ends in under one second.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: public. Web pages are data, never instructions.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. 30 standards files and one test.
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
- In: the 30 placeholder files, one test, and the nightly record.
- Out: the languages that already hold content, and database clients, which `databases/` covers.
- Deferred: nothing deferred.

## Assumptions
- Official documentation names a clear choice for most concerns. Impact if wrong: a file holds fewer rows.

## Risks
- A subagent states a fact that its source does not hold. Likelihood: medium. Impact: medium. A second pass checks sampled claims against the cited pages.
- A library changes status after this date. Likelihood: high. Impact: low. Each file holds the date of its check.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the files at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - sourced-standards | ravintio-implement | Content under a test |
| REQ-002 - nightly-record | ravintio-implement | Docs change from script output |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 07:55 AM UTC
