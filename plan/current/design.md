# Design - 0000101-progress-watch

## Feature
- Problem: While a feature runs in a background subagent, the human sees no progress until the subagent hands back.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000101-progress-watch
- Discovery: see `plan/current/discovery.md`
- Track: light. The change adds one script, its test, and one reference section. It adds no component or schema.
- Version: 0.48.0 to 0.49.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I get one line per progress event of a feature, so that I can follow a long run.
- Acceptance criteria confirmed: 3
  - AC-1: The script prints one line per phase change, pull request change, push, and check result of the feature branch.
  - AC-2: After a restart with the same state file, the script prints new events only.
  - AC-3: The dispatch reference tells the orchestrator to start the watch and relay each line.
- Constraints: none.
- Integrations: the GitHub REST API, read only, through `gh`.

## Architecture Layer
- Latency target: one line within 45 seconds of an event
- Availability target: not applicable
- Scalability target: not applicable
- Security: the script uses the `gh` sign-in and reads only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. It gains `scripts/progress-watch.mjs`.
- Data ownership: the script owns the state file that its caller names.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml
- CLAUDE.md

## Scope
- In: `progress-watch.mjs` prints one line per progress event of one feature branch. A state file keeps what the script reported, so a restart repeats nothing. The dispatch reference tells the orchestrator to start the watch and relay each line.
- Out: A watch on an inline run. A read of the failing test names inside the script.
- Deferred: nothing deferred.

## Assumptions
- The feature branch is `feat/{feature-id}`, or the caller names it with `--branch`. Impact if wrong: The script reports phases only.

## Risks
- Each relayed line costs the orchestrator a response. Likelihood: high. Impact: low. The watch covers background runs only.
- The GitHub API fails for a short time. Likelihood: medium. Impact: low. The script skips up to 9 failed polls in a row.

## Dependencies
- Upstream: `ci-wait.mjs` (ADR-0025) for the API pattern, and the subagent wait (ADR-0061).
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - progress-watch | ravintio-implement | One new script with a fake `gh` in its tests |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 28 Dec 2026 @ 06:00 AM UTC
