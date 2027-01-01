# Design - 0000121-steering-and-digest

## Feature
- Problem: the human must interrupt the agent to steer it, and must read five places to learn what happened.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000121-steering-and-digest
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.63.0 to 0.64.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I want to leave a note in my own words, so that I can steer without a stop.
  - US-002: As an engineer, I want to write as I like, so that a style rule never blocks my note.
  - US-003: As an engineer, I want one page after a break, so that I read only what needs me.
- Acceptance criteria confirmed: in the requirement files
- Constraints: a note never lifts a Hard Limit or a guard. Both commands work with no network.
- Integrations: none.

## Architecture Layer
- Latency target: each command ends in under two seconds.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. A note is an instruction, so the rules say whose notes count.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Two new scripts, lines in four scripts that the loop already runs, one reference, and skill steps.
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
- In: the three requirements of row 63.
- Out: a push message to the phone of the human.
- Deferred: nothing deferred.

## Assumptions
- The human can write to the working tree or to chat. Impact if wrong: a note waits until the next branch starts from `main`.

## Risks
- A note from someone else steers the agent. Likelihood: low. Impact: high. The rules accept a note from the human only, and no note lifts a guard.
- The digest hides a risky choice. Likelihood: medium. Impact: medium. It lists each high-risk bundle, deviation, and accepted finding.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - steering-notes | ravintio-implement | Script change with tests first |
| REQ-002 - own-words | ravintio-implement | Script change with tests first |
| REQ-003 - digest | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 03:03 PM UTC
