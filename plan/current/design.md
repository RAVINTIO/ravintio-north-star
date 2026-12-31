# Design - 0000112-earlier-checks

## Feature
- Problem: a size cap or a missed living doc shows up late, after the agent wrote the text. The meter also hides what fills the context.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000112-earlier-checks
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.54.0 to 0.55.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I see the room under each size cap before I edit, so that no edit passes a cap.
  - US-002: As the agent, I find room in the overview and the skill bodies, so that a new rule fits.
  - US-003: As the agent, I get a plan that lists each living doc the change needs, so that the plan misses none.
  - US-004: As the agent, I read the prose command in the implement skill, so that I check prose before a commit.
  - US-005: As the human, I read a ranked list of token sources, so that I know what to cut next.
- Acceptance criteria confirmed: in the requirement files
- Constraints: no rule disappears in a trim, and no cap rises.
- Integrations: none.

## Architecture Layer
- Latency target: the room check ends in under one second.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The meter prints names and counts, never message text.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One new script, changes to three scripts, and shorter skill text.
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
- In: the five items of row 54.
- Out: a higher cap, and a hook that blocks an edit.
- Deferred: nothing deferred.

## Assumptions
- Four characters make about one token. Impact if wrong: the ranking keeps its order, but its token figures shift.

## Risks
- A trim drops a rule. Likelihood: medium. Impact: medium. Each rule id keeps one home, and the tests read the rule text.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - cap-room | ravintio-implement | Script change with tests first |
| REQ-002 - trimmed-text | ravintio-implement | Text change under a test |
| REQ-003 - planned-docs | ravintio-implement | Script change with tests first |
| REQ-004 - prose-command | ravintio-implement | Text change under a test |
| REQ-005 - token-sources | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 07:24 AM UTC
