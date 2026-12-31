# Design - 0000111-run-logs-and-drafts

## Feature
- Problem: the run log and the drafts state things that no check confirmed. Marker times are not the real ones, and drafts carry facts from an older run.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000111-run-logs-and-drafts
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.53.0 to 0.54.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I read marker times that the builder logged after a real test, so that I can trust the run log.
  - US-002: As the human, I read log lines with times from the clock only, so that no typed time misleads me.
  - US-003: As the agent, I get drafts that hold current facts or a marked gap, so that no stale fact ships.
  - US-004: As the human, I see an `Achieved` time only when the loop ends, so that the report stays true.
  - US-005: As an agent that updates the pack, I read the shipped version in `component.yml`, so that I can spot an old copy.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the marker line forms stay the same, so every archived log still passes its check.
- Integrations: none.

## Architecture Layer
- Latency target: a log write waits at most 10 seconds for another writer.
- Availability target: not applicable
- Scalability target: 8 writers at once lose no line.
- Security: no auth change. Data classification: internal. The check command runs with no shell.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Changes to six scripts, one new shared module, and the rules that name them.
- Data ownership: the run owns `plan/current/build-log.md`. Subagents append markers through the script only.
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
- In: the six items of row 53, and the front matter fault in `ship-draft.mjs`.
- Out: any change to an archived log.
- Deferred: nothing deferred.

## Assumptions
- Every unit has a command that checks it, such as a test or the prose check. Impact if wrong: the unit cannot log `GREEN`, and the agent adds a check.

## Risks
- A required check command breaks a repo with old habits. Likelihood: medium. Impact: low. The refusal names the new form.
- A crash leaves the lock behind. Likelihood: low. Impact: low. The next writer removes a lock older than 30 seconds.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - true-markers | ravintio-implement | Script change with tests first |
| REQ-002 - typed-times | ravintio-implement | Script change with tests first |
| REQ-003 - fresh-drafts | ravintio-implement | Script change with tests first |
| REQ-004 - achieved-time | ravintio-implement | Script change with tests first |
| REQ-005 - pack-version | ravintio-implement | Script change with tests first |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 07:04 AM UTC
