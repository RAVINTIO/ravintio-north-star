# Design - 0000100-message-times

## Feature
- Problem: Nothing checks the time on a mid-turn message, on a reply between runs, or on a prefix with no time.
- Adoption mode: standard-iterative (signal: pack source beside the newest archive)
- Feature ID: 0000100-message-times
- Discovery: see `plan/current/discovery.md`
- Track: light. The change edits three hooks and their docs, and adds no component or schema.
- Version: 0.47.0 to 0.48.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I see the local time at the start of every message, so that I can follow a run at a glance.
- Acceptance criteria confirmed: 4
  - AC-1: The Stop hook warns when the final reply has no time, in a run and between runs.
  - AC-2: The Stop hook warns when a mid-turn message has no time, or a time over the margin from its own timestamp.
  - AC-3: Backticks and bold marks around the time or the prefix cause no miss and no `loop-continue` block.
  - AC-4: The boot template, `CLAUDE.md`, and the hook docs state the rule, and the full suite passes.
- Constraints: none.
- Integrations: none.

## Architecture Layer
- Latency target: the hook adds one transcript read at the end of a turn
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The hook logs the first 80 characters of a miss to a local file that git ignores. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: none.

## Engineering Layer
- Stack: node / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Three Stop hooks and the boot template change.
- Data ownership: the hook owns `plan/.prefix-misses.log`.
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
- In: `check-reply-prefix.mjs` checks the time on the final reply and on each mid-turn message. The time check also runs between runs, in a repo that holds `plan/north-star.md`. The three Stop hooks that read a prefix ignore Markdown marks around it. The boot template, `CLAUDE.md`, and the hook docs state the rule.
- Out: A hook that blocks a turn over a missing time. A check of subagent messages.
- Deferred: nothing deferred.

## Assumptions
- The transcript keeps one `assistant` entry per content block, with a `timestamp`. Impact if wrong: The mid-turn check finds nothing and stays silent.

## Risks
- A long tool call sits between the clock read and the message. Likelihood: low. Impact: low. The 2 minute margin covers a short gap.
- The warning repeats when a Stop hook sends the agent back to work. Likelihood: medium. Impact: low. The scan starts again at the Stop hook feedback.

## Dependencies
- Upstream: `check-reply-prefix.mjs`, `loop-continue.mjs` (ADR-0058), and `clock-context.mjs`.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - message-times | ravintio-implement | One hook gains a scan, with tests first |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 28 Dec 2026 @ 05:50 AM UTC
