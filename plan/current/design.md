# Design - 0000102-ignore-harness-copies

## Feature
- Problem: `.gitignore` names the Claude Code copies only, so a copy from another harness can reach a commit.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000102-ignore-harness-copies
- Discovery: see `plan/current/discovery.md`
- Track: light. The change edits two ignore files, one test, and one doc.
- Version: 0.49.0 to 0.50.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I keep every harness copy out of git, so that `ravintio-north-star/` stays the one source.
- Acceptance criteria confirmed: 3
  - AC-1: The repo and pack `.gitignore` list the harness folders and boot files.
  - AC-2: Git still tracks `.claudeignore` and `plan/state/`.
  - AC-3: Setup adds no harness line to a `.gitignore` that a repo already has.
- Constraints: follow the `zero` and `framework` packs.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Its `.gitignore` and one reference doc change.
- Data ownership: no data changes.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .gitignore
- plan/
- docs/
- product.yml

## Scope
- In: The harness list in the repo and pack `.gitignore`. A test of the list. The commit table in `pipeline-reference.md`.
- Out: Any change to `.claudeignore`. Any harness line that setup adds to an existing `.gitignore`.
- Deferred: nothing deferred.

## Assumptions
- No repo file under a listed path needs git. Impact if wrong: Git leaves a new file out of a commit.

## Risks
- A repo with no `.gitignore` shares its own `AGENTS.md`. Likelihood: low. Impact: low. The doc names the negation rule that keeps the file.

## Dependencies
- Upstream: the `.gitignore` of the `framework` pack, and decision 0360 of the `zero` pack.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - ignore-harness-copies | ravintio-implement | One list in two files, with a test first |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 29 Dec 2026 @ 02:05 AM UTC
