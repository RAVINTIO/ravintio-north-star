# Design - 0000110-guards-and-queue

## Feature
- Problem: four pack tools fail on real input. A split merge call passes the guard, and three loop scripts mishandle valid files or a commit email that GitHub rejects.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000110-guards-and-queue
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.52.0 to 0.53.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I get one tested `merge-guard` proposal that also catches split merge calls, so that I apply one patch.
  - US-002: As the human, I keep code fences and line endings when a queued goal moves, so that my north star stays intact.
  - US-003: As the human, I get the post-merge records for a row with an empty PR cell, so that no run needs a hand edit.
  - US-004: As the human, I learn at the run start that GitHub may reject my commit email, so that no push fails late.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the live and pack copies of `merge-guard.mjs` stay unchanged.
- Integrations: none new. The email check reads local git only.

## Architecture Layer
- Latency target: the proposed guard decides a command of 60,000 characters in under 1 second.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. No output prints the commit email.
- Data privacy: the email check names the fault and never the address.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Changes to three scripts, one reference, and the proposal in backlog 0000104.
- Data ownership: the human owns `plan/north-star.md`. `goal-next.mjs` moves one goal and sets the status.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the four features of row 52.
- Out: any change to the live or pack `merge-guard.mjs`.
- Deferred: applying the proposal, which the human does from backlog 0000104.

## Assumptions
- An address at `users.noreply.github.com` always passes the GitHub privacy check. Impact if wrong: a push fails as it does now.

## Risks
- A wider tripwire blocks a harmless command. Likelihood: low. Impact: low. The scan trips only when flags alone stand between `pr` and `merge`.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the script changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - merge-guard-proposal | ravintio-implement | Proposal with its own tests |
| REQ-002 - goal-move | ravintio-implement | Script change with tests first |
| REQ-003 - empty-pr-cell | ravintio-implement | Script change with tests first |
| REQ-004 - commit-email | ravintio-implement | Script change with tests first |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 06:53 AM UTC
