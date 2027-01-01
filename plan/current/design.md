# Design - 0000118-goal-contract

## Feature
- Problem: the loop reports a goal as achieved when its roadmap is empty, and no check proves the goal.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000118-goal-contract
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.60.0 to 0.61.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I name outcomes with checks, so that `achieved` means the goal holds.
  - US-002: As an engineer, I see which outcome each row serves, so that no work lacks a purpose.
  - US-003: As an engineer, I read the plan and its assumptions once at the start, so that I can correct them early.
  - US-004: As the agent, I get drafts and warnings that fit this run, so that I fix nothing by hand.
- Acceptance criteria confirmed: in the requirement files
- Constraints: a repo with no outcomes table keeps working, and the loop asks no new question.
- Integrations: none.

## Architecture Layer
- Latency target: the lint ends in under one second. A check runs for at most 15 minutes by default.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The checks are commands from files that a repo author writes, as `baselineCommand` is.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One new script, fixes to three scripts, and changes to the loop skill and two templates.
- Data ownership: the agent owns the outcomes in the roadmap. The human owns any outcomes in the north star.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the four requirements of row 60.
- Out: a check that judges quality without a command.
- Deferred: nothing deferred.

## Assumptions
- Most outcomes can have a command as a check. Impact if wrong: those outcomes read `human`, and the report lists them as unproven.

## Risks
- The agent writes a check that proves nothing. Likelihood: medium. Impact: high. The lint refuses a trivial command, and the opening brief shows each check.
- A check changes data. Likelihood: low. Impact: medium. The roadmap rules ask for checks that leave no trace.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - proven-goal | ravintio-implement | Script change with tests first |
| REQ-002 - traced-rows | ravintio-implement | Script change with tests first |
| REQ-003 - opening-brief | ravintio-implement | Skill and template text under a test |
| REQ-004 - draft-and-size-fixes | ravintio-implement | Script change with tests first |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Jan 2027 @ 02:19 PM UTC
