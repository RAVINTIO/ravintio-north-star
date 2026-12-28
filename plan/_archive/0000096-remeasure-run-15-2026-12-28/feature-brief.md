---
title: "Feature Brief - remeasure-run-15"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - remeasure-run-15

**Feature ID:** 0000096-remeasure-run-15

> The agent drafted this brief from roadmap row 46 and `plan/north-star.md`.

## Business Goal

The north star asks for two re-measures after rows 42 and 43, so the pair shows the spread. This run begins with fresh context and repeats 0000095. Its mean also compares with 0000092.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| remeasure-run-15 | As the agent, I meter a one-line change with fresh context, so that its record shows the spread against 0000095 | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `docs/token-meter.md` gains one line |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| `plan/token-baseline.md` | the north-star loop | later features (read only) |

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | Markdown |
| Runtime | none |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test (existing suite) |
| IaC | none |
| Cloud | none |
| Compute | none |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- One line in `ravintio-north-star/docs/token-meter.md`.
- The comparison in `plan/token-baseline.md`, written after the merge.

### Out of Scope
- Any further token cut.
- Backlog entries 0000097 and 0000099, which stay uncommitted files in the human's checkout.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Run size | One changed line outside `plan/` and `docs/adr/` | `git diff --stat origin/main` |

## Constraints and Assumptions

### Constraints
- One session in the project folder during the run, so the meter counts this run only.

### Assumptions
- The transcript format matches the one the meter reads.

## Scenario Paths

**Happy path:** The doc gains its line, CI passes, the PR merges, and the meter output lands in `plan/token-baseline.md` beside the baseline.

> As above.

**First-run path:** The baseline file exists. The agent adds a section for this run and keeps the baseline as it stands.

> As above.

**Error / sad path:** If the meter reports 0 responses for a phase that ran, the transcript format changed. The agent records the failure rather than a number.

> As above.

**Cross-session continuity:** The archived build log keeps the phase times, so the meter can run again after a reset.

> As above.

## Acceptance Criteria

- [ ] `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
- [ ] The full suite passes.
- [ ] After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`. It holds the change from the baseline and from 0000092 and 0000095. Its notes compare the P0 response count with the 3 in 0000095. Each phase shows a non-zero response count.
