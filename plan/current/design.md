# Design - 0000093-loop-tail-cut

## Feature
- Problem: After the final merge of a re-measure run, the loop end writes three records by hand. In 0000092 the tail took 22 responses and 2,269,940 tokens, 43% of the run with the tail.
- Adoption mode: standard-iterative (signal: pack source beside the 0000092 archive)
- Feature ID: 0000093-loop-tail-cut
- Discovery: see `plan/current/discovery.md`
- Track: light. The change adds one script and one test to the pack, and adds no component or schema.
- Version: 0.42.0 to 0.43.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent at the loop end, I run one command that writes the re-measure records, so that the tail takes fewer responses.
- Acceptance criteria confirmed: 4
  - AC-1: `remeasure-draft.mjs {feature-id} --pr {n} --body {file}` reads the run's archived build log and runs `token-meter.mjs --json` with and without `--until`. It appends a `## Re-measure: {feature-id}` section to `plan/token-baseline.md`. The section holds the field table, the meter table with the post-merge rows, and the change from the baseline and the last two re-measures.
  - AC-2: The same command adds the run's row to the shipped features and measurements tables of `plan/north-star-report.md`. It sets the `**Achieved:**` time and rewrites the results bullets.
  - AC-3: The same command writes the loop-end PR body to `{file}`, with Summary, Result, and Test plan sections. It refuses with exit 2 and writes nothing when the section exists or a source is missing.
  - AC-4: `north-star-files.md` tells the loop end to run the command after a re-measure row, and the full suite passes.
- Constraints: the skill bodies have 9 characters of headroom, so the step goes in a reference.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (local script)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script reads counts only and writes no message text. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the script prints one `Review:` line for each record line the agent must check.
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, which gains `scripts/remeasure-draft.mjs` and its test.
- Data ownership: the north-star loop owns `plan/token-baseline.md` and `plan/north-star-report.md`. The script writes them for the loop.
- Deployment: ships in the pack. The `.claude/skills` copy gets the changed reference.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the script, its test, the loop-end step in `north-star-files.md`, a line in `ravintio-north-star/docs/token-meter.md`, and the `.claude` copy.
- Out: the stale P0 draft facts, which row 43 fixes. The re-measure, which rows 44 and 45 run.
- Deferred: nothing deferred.

## Assumptions
- The baseline section's `## Input tokens` table and each re-measure's `### Input tokens` table keep their current shape. Impact if wrong: the script refuses, and the agent writes the record by hand.

## Risks
- The notes lose the run context that the agent wrote by hand. Likelihood: medium. Impact: low. The script prints a `Review:` line, and the agent adds a note in the same commit.
- Two comparison runs hide a trend that the wide table showed. Likelihood: low. Impact: low. The earlier sections keep the full history.

## Dependencies
- Upstream: `token-meter.mjs` (ADR-0036, ADR-0056) and `run-facts.mjs` (ADR-0066).
- Downstream: rows 44 and 45 use the script at their loop end.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - re-measure draft | ravintio-implement | One script, one test, and one reference edit |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 13 Dec 2026 @ 12:14 PM UTC
