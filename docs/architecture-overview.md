# Architecture Overview

> This doc describes the system as it is. Its manifest in `docs/manifest/` sets its scope.

## System Summary

This repo holds RAVINTIO North Star. The human writes a loose north star in `plan/north-star.md`. The pack's agents plan a roadmap, then design, build, validate, and merge each feature without a human gate.

## Components

| Component | Type | Purpose | Status |
|-----------|------|---------|--------|
| ravintio-north-star | component-pack | The pipeline pack: skills, hooks, scripts, templates, standards, setup, and tests | active |

## Communication Patterns

```mermaid
flowchart LR
    H[Human] -->|writes| NS[plan/north-star.md]
    NS --> L[north-star skill]
    L -->|writes| RM[plan/roadmap.md]
    L -->|one feature| O[orchestrator P0]
    O --> P[plan, implement, validate]
    P --> S[ship]
    S -->|REST: PR, checks, squash merge| GH[GitHub]
    S --> L
```

Setup copies the pack's skills and hooks into `.claude/`. It also adds a missing goal queue to `plan/north-star.md`. At session start, `clone-check.mjs` fetches and warns about a stale clone. Claude Code runs the hooks on each tool call. A run that edits the pack copies each edited file to `.claude/`, and P3 diffs the two trees. `merge-guard` allows only two exact squash-merge shapes. `gate-write` blocks code until `plan/current/design.md` holds a confirmation line. Each pipeline skill keeps trigger-only rules in `references/` files. The skill's Pack Index names each trigger.
`build-log-phase.mjs line` and the `prose-on-write.mjs` hook run the prose rules before any commit.

The `loop-continue.mjs` Stop hook blocks a stop while a roadmap row is open, unless the reply is `Blocked:` or `Question:` or a subagent wait. `check-reply-prefix.mjs` warns when a message of the turn lacks the local time (ADR-0076). `progress-watch.mjs` prints each progress event of a background feature run (ADR-0077).

The files in `plan/` and `docs/` carry all run state. The agent commits every artifact at each context bookend. After a host compaction or a human `/clear`, resume detection continues from the files.

`run-start.mjs` sets the roadmap row to `active`, writes the sentinels, and opens the P0 block before the baseline runs. It checks the commit email. It also prints the P0 facts and any `p0-draft.mjs` command, which drafts P1 and P3 with `--phase`. `ship-draft.mjs` drafts the P4 records and the PR request. `run-facts.mjs` feeds both drafts current facts, with re-measure facts from `plan/token-baseline.md`. `remeasure-draft.mjs` drafts the loop-end re-measure records. `build-log-phase.mjs confirm` writes the design stamp, and `next` changes phase. `goal-next.mjs` starts queued goals, and `lead-time.mjs` times each run. `ci-lanes.mjs` measures CI jobs and reads the nightly run. `run-archive.mjs` checks the log, writes the build report phase table from it, archives the run, and clears the sentinels. Before the squash, `ci-wait.mjs checks` waits for green CI. After the squash, `post-squash.mjs` writes the shipped row, the CI duration, the `Merged:` marker, and the changelog PR link. It also closes the P4 block at the PR's `closed_at` time with `build-log-close.mjs`. `build-log-check.mjs` skips its git history checks on a merged log, and reads only an archived run's own commits. The north-star skill commits these records on the next bundle's branch (ADR-0080).

CI runs the pack suite in the `pack-tests` job on every open or updated PR and every push. Tests of this repo's own files skip in a consumer repo, and one test runs the suite in one (ADR-0064). The CI cleanup job deletes the session branch when a PR closes. The north-star skill waits for that run to end with `ci-wait.mjs close`, then runs `branch-reset.mjs`. The script pushes with the lease if the branch exists, or with `-u` if CI deleted it.

On request, the `ravintio-workflow-review` skill checks archived runs against the pack rules and files one backlog entry per gap. The last bundle's PR carries the final report. After the merge, the north-star skill writes a downloadable one.

`baseline-failures.mjs` records and checks the baseline from node:test TAP output or the pack runner format. P2 runs the docs ship check before its full suite, and P4 runs it again.

## Data Ownership

| Data Store | Owner | Consumers |
|------------|-------|-----------|
| `plan/north-star.md` | the human | ravintio-north-star (reads, sets `status`, and adds an empty goal queue) |
| `plan/roadmap.md`, `plan/current/`, `plan/_archive/` | ravintio-north-star | the human (reads and edits the roadmap) |
| `plan/token-baseline.md` | ravintio-north-star | the human (reads the meter tables) |
| `docs/adr/` | ravintio-north-star | the human |

## External Dependencies

| Dependency | Type | Components That Use It |
|-----------|------|----------------------|
| GitHub REST API through `gh api` | API | ravintio-north-star |
| GitHub Actions (`.github/workflows/ravintio.yml`) | CI | ravintio-north-star |
| Node 22 built-ins, including `node:test` | runtime | ravintio-north-star |

## Key Architectural Decisions

- ADR-0001: the pack is RAVINTIO North Star in `ravintio-north-star/`.
- ADR-0002: one workflow, with the north star as the only human input.
- ADR-0003: a north-star skill owns the outer loop.
- ADR-0004: the agent confirms its own design.
- ADR-0005: every ADR names its decider.
- ADR-0006: the agent decides additive schema changes.
- ADR-0007: the agent squash-merges its own PR.
- ADR-0008: feature branches, and host session branches with a reset.
- ADR-0009: stops only for real risks or a north-star conflict.
- ADR-0010: the loop ends with a report.
- ADR-0011: CI allows the host PR footer on cloud session branches only.
- ADR-0046: skill bodies and the boot template hold rules and steps only. ADRs keep the reasons.
- ADR-0049 to ADR-0072: review fixes and token cuts, such as one short light-run section.
- ADR-0079 and ADR-0080: bundles, and the build-speed rules that the pack applies itself.
- ADR-0081: the goal move.
