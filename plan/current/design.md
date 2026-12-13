# Design - 0000094-p0-fresh-facts

## Feature
- Problem: `p0-draft.mjs` copies the comparison runs and the P0 target of the like run. In 0000092 it copied 9 stale facts, and P0 took 16 responses against 12 in 0000089.
- Adoption mode: standard-iterative (signal: pack source beside the 0000093 archive)
- Feature ID: 0000094-p0-fresh-facts
- Discovery: see `plan/current/discovery.md`
- Track: light. The change edits one script and its test, and adds no component or schema.
- Version: 0.43.0 to 0.44.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent on a re-measure run, I get a draft with current comparison runs, so P0 fixes fewer facts.
- Acceptance criteria confirmed: 3
  - AC-1: `run-facts.mjs` reads each re-measure section of `plan/token-baseline.md`: its id, its mean per response, and its P0 response count.
  - AC-2: `p0-draft.mjs` swaps a list of re-measure ids and a list of re-measure mean bullets for the last two re-measures. It swaps the like run's own comparison run, and its P0 count on a P0 line, for the last re-measure and its count.
  - AC-3: Without `plan/token-baseline.md` the draft runs as before, and the full suite passes.
- Constraints: the swaps touch only lines that name a re-measure id, so a draft from a non-re-measure run stays as it was.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (local script)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script reads repo files and writes drafts under `plan/current/`. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the script still prints a `Review:` line for each draft line that names another id.
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `p0-draft.mjs` and `run-facts.mjs` gain the re-measure facts.
- Data ownership: none. The script reads `plan/token-baseline.md` and writes drafts only.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- plan/
- docs/
- product.yml

## Scope
- In: the reader in `run-facts.mjs`, the swaps in `p0-draft.mjs`, tests, and one line in `docs/architecture-overview.md`.
- Out: free prose such as "All seven began after `/clear`". The `Review:` lines still flag those lines when they name an id.
- Deferred: nothing deferred.

## Assumptions
- Each re-measure section keeps the `### Input tokens` table with a `P0` row and a `Total` row. Impact if wrong: the reader skips the section, and the draft keeps the old fact with a `Review:` line.

## Risks
- A swap changes an id list that is not a comparison, such as a list of rows a run covers. Likelihood: low. Impact: low. The swap fires only when every id in the list names a re-measure section.

## Dependencies
- Upstream: `plan/token-baseline.md` (ADR-0039) and the comparison runs of ADR-0073.
- Downstream: rows 44 and 45 draft P0 from 0000092.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - fresh re-measure facts | ravintio-implement | One reader, one swap set, and their tests |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 13 Dec 2026 @ 12:24 PM UTC
