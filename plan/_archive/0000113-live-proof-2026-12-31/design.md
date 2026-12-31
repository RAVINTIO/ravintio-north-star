# Design - 0000113-live-proof

## Feature
- Problem: `setup.ps1 --update` and the nightly lane shipped with no real run, so nothing proves that they work.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000113-live-proof
- Discovery: see `plan/current/discovery.md`
- Track: light. The bundle adds no component, no schema, and no change to access rules.
- Version: 0.55.0 to 0.56.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I update a pack with `setup.ps1 --update`, so that a Windows repo gets the same result as `setup.sh`.
  - US-002: As the agent, I run a nightly workflow in this repo, so that the pass and failure paths both have proof.
  - US-003: As the human, I read the lead time of rows 52 to 54, so that I know how fast the bundles ship.
- Acceptance criteria confirmed: in the requirement files
- Constraints: the nightly workflow never starts on a push or a pull request.
- Integrations: GitHub Actions.

## Architecture Layer
- Latency target: each nightly job ends in under 20 minutes.
- Availability target: not applicable
- Scalability target: not applicable
- Security: the workflow has read-only permission and holds no secret. Data classification: public.
- Data privacy: no regulated data.
- Observability: `ci-lanes.mjs nightly` reads the latest result.
- Cost boundary: standard runners, which cost nothing for a public repo

## Engineering Layer
- Stack: node / node:test (existing suite) / PowerShell 7 / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. One new test for setup, one new test for the workflow, and one workflow file.
- Data ownership: no change.
- Deployment: the test ships in the pack. The workflow belongs to this repo only.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- .github/
- plan/
- docs/
- product.yml

## Scope
- In: the setup test, the nightly workflow, and the lead-time record.
- Out: a move of any PR job, and a change to the live `merge-guard` hook.
- Deferred: the real nightly runs need the merge, so the next bundle records them.

## Assumptions
- The `windows-latest` runner has PowerShell 7, Node, and Git. Impact if wrong: the first nightly run fails and names the job.

## Risks
- The update test fails on Windows for a reason that macOS hides. Likelihood: medium. Impact: low. The nightly run shows it, and the fix is the first row of the next bundle.

## Dependencies
- Upstream: none.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - setup-ps1-update | ravintio-implement | Test of a real setup run |
| REQ-002 - nightly-lane | ravintio-implement | Workflow file with a test first |
| REQ-003 - lead-time-record | ravintio-implement | Docs change from script output |

## Repo Instructions
- `pack-version.md`: the ship step sets the version in `product.yml` and `component.yml`.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 31 Dec 2026 @ 07:45 AM UTC
