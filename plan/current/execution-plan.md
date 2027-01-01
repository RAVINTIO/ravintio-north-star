# Execution Plan - decision-queue

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000119-decision-queue
**Version:** 0.62.0
**Status:** active

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-waiting-list.md](requirements/req-001-waiting-list.md) | A question for the human waits in one list, with options and a recommendation. |
| [req-002-free-rows.md](requirements/req-002-free-rows.md) | The loop picks the next row that waits for nothing. |
| [req-003-stop-hook.md](requirements/req-003-stop-hook.md) | The stop hook sends the agent on when a blocked row leaves another row free. |
| [req-004-resume-path.md](requirements/req-004-resume-path.md) | A waiting row keeps its work on its branch and resumes after the answer. |

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New script and module | new `decision-queue.test.mjs` | U1 |
| Stop hook | `loop-continue.test.mjs`, `message-times.test.mjs` | U2 |
| Run start, resume, goal check | `run-scripts.test.mjs`, `checks.test.mjs`, `goal-check.test.mjs` | U3 |
| Stop rules and loop skill | `gates.test.mjs`, `build-speed.test.mjs`, `north-star.test.mjs`, `body-trim.test.mjs` | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `scripts/decision-queue.mjs` | new | U1 |
| `hooks/enforcement/roadmap-rows.mjs` | new | U1 |
| `hooks/enforcement/loop-continue.mjs` | f327f65 | U2 |
| `scripts/run-start.mjs` | 0a1dc33 | U3 |
| `scripts/resume-detect.mjs` | 073cff8 | U3 |
| `scripts/goal-check.mjs` | 0a1dc33 | U3 |
| `skills/ravintio-north-star/SKILL.md` | 0a1dc33 | U4 |
| `skills/ravintio-orchestrator/references/orchestrator-exception-stops.md` | 068f57d | U4 |
| `skills/ravintio-orchestrator/references/orchestrator-resume-detection.md` | 073cff8 | U4 |
| `templates/standard-boot.md` | 818103f | U4 |
| `docs/architecture-overview.md` | 0a1dc33 | U5 |
| `docs/decisions-index.md` | 0a1dc33 | U5 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `decision-queue.mjs`, `roadmap-rows.mjs`, `decision-queue.test.mjs` | 1 | It sets the shared module that each later unit imports | none |
| U2 | U1 | `loop-continue.mjs` | 2 | none | none |
| U3 | U1 | `run-start.mjs`, `resume-detect.mjs`, `goal-check.mjs` | 2 | none | none |
| U4 | U1 | the loop skill, the orchestrator references, `standard-boot.md` | 2 | none | none |
| U5 | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0089-decision-queue.md` | 2 | none | none |
