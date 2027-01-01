# Design - 0000119-decision-queue

## Feature
- Problem: one item that needs the human stops every row, also the rows that do not depend on it.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000119-decision-queue
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.61.0 to 0.62.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I read each open question in one place, so that I answer them together when it suits me.
  - US-002: As an engineer, I want free work to go on, so that one question does not cost a day.
  - US-003: As an engineer, I want the harness to enforce this, so that it does not rest on memory.
  - US-004: As the agent, I continue a waiting row where it stopped, so that the row keeps all its work.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the agent never answers for the human. A stop that hits every row still ends the turn.
- Integrations: none.

## Architecture Layer
- Latency target: the hook still answers in under one second.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. A destructive schema change, an open security finding, and a north-star conflict still need the answer of the human.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One new script, one shared hook module, changes to the stop hook and three scripts, and new stop rules.
- Data ownership: the agent adds entries to `plan/decisions.md`. The human owns each answer in it.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the four requirements of row 61.
- Out: an answer that the agent gives after a timeout.
- Deferred: nothing deferred.

## Assumptions
- Most rows name what they need. Impact if wrong: a row starts too early, and its tests or its merge show that.

## Risks
- The agent queues a stop that hits every row, such as a refused push. Likelihood: low. Impact: medium. The stop table names the scope of each stop.
- The branch of a waiting row falls behind `main`. Likelihood: high. Impact: medium. The resume steps merge `main` first and run the full suite again.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - waiting-list | ravintio-implement | Script change with tests first |
| REQ-002 - free-rows | ravintio-implement | Script change with tests first |
| REQ-003 - stop-hook | ravintio-implement | Script change with tests first |
| REQ-004 - resume-path | ravintio-implement | Script change and skill text with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 02:28 PM UTC
