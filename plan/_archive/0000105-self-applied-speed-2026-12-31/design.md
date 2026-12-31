# Design - 0000105-self-applied-speed

## Feature
- Problem: a product repo gets the build-speed rules only when the human writes a prompt for each step.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000105-self-applied-speed
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.51.0 to 0.52.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I update the pack and get the goal queue and the speed offer, so that I write no prompt.
  - US-002: As the human, I see which CI jobs to move to nightly and the time saved, so that a PR waits less.
  - US-003: As the human, I get no PR that holds only records, so that each PR ships a feature.
  - US-004: As the human, I get a warning about a stale clone, so that no session builds on old code.
  - US-005: As the human, I get a tested `merge-guard` fix to apply, so that I decide on the guard.
  - US-006: As the human, I see one bundle built by parallel subagents, so that I know the rules work.
- Acceptance criteria confirmed: in the requirement files
- Constraints: one branch in the main folder, with no worktrees. No change to the event-storming or proximity chat repos.
- Integrations: the GitHub REST API through `gh`.

## Architecture Layer
- Latency target: the clone check ends within 6 seconds, so a session start never waits longer.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The live `merge-guard` stays as it is.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node, bash, powershell / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Three new scripts, one workflow template, and changes to setup, one session hook, and the loop rules.
- Data ownership: the human owns `plan/north-star.md`. Setup adds one empty section, and sets `speed` only after a yes.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the six features of row 51.
- Out: any change to the live `merge-guard`. Any change to another repo.
- Deferred: the `merge-guard` change itself, which the human applies from backlog 0000104.

## Assumptions
- Job names tell which suite a job runs. Impact if wrong: the script misses a slow job, and its table still shows the time.
- PR jobs run in parallel. Impact if wrong: the script understates the saving, so it never moves a job without cause.

## Risks
- A fetch at session start is slow or offline. Likelihood: medium. Impact: low. A time limit ends it, and the check says so.
- Two subagents write one file. Likelihood: low. Impact: medium. Each prompt names the files it may write.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - complete-update | ravintio-implement | Script and setup change with tests first |
| REQ-002 - ci-lanes | ravintio-implement | Script and template with tests first |
| REQ-003 - feature-pr-records | ravintio-implement | Rules and one resume finding with tests first |
| REQ-004 - stale-clone | ravintio-implement | Script and hook change with tests first |
| REQ-005 - merge-guard-proposal | ravintio-implement | Proposal with its own tests |
| REQ-006 - live-proof | ravintio-implement | Parallel dispatch, measured |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 06:28 AM UTC
