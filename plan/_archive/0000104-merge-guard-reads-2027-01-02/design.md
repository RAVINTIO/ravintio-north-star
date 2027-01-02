# Design - 0000104-merge-guard-reads

## Feature
- Problem: `merge-guard` refuses a GitHub read that only mentions a merge, and the work stops for no gain in safety.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000104-merge-guard-reads
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to sign-in or access rules.
- Version: 0.66.0 to 0.67.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As an engineer, I want the agent to read GitHub without a refusal, so that it works on without me.
  - US-002: As an engineer, I want the rules to match the hook, so that the agent knows what it can run.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the two squash-merge shapes stay as they are. The human applied the change to the guard, and the agent writes the texts around it.
- Integrations: none.

## Architecture Layer
- Latency target: the hook decides in under 1 second.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth change. Data classification: internal. The guard lets through a closed list of reads. It also catches split merge calls that it missed before.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One hook, its tests, and the texts that describe it.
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
- In: the patched hook, its tests, its texts, and the backlog entry.
- Out: any other change to the rules of the hook.
- Deferred: nothing deferred.

## Assumptions
- The flag lists match the installed `gh`. Impact if wrong: the hook refuses a read, or passes a flag that the reviewer must judge.

## Risks
- A read flag could hide a write. Likelihood: low. Impact: high. An independent reviewer tries to get a merge through before this ships.

## Dependencies
- Upstream: none.
- Downstream: each repo that imports the pack gets the changes at its next update.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - plain-reads | ravintio-implement | The tests came with the patch |
| REQ-002 - guard-texts | ravintio-implement | Text change |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 02 Jan 2027 @ 07:08 AM UTC
