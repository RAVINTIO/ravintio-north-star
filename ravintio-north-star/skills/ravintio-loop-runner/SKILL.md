---
name: ravintio-loop-runner
description: Canonical loop mechanics for every pipeline loop: state file conventions, stop rules, escalation format, toggle protocol. Loaded by any phase agent entering a loop.
---

# RAVINTIO - loop-runner

> The skill that runs the loop defines only its own rubric and pass condition.

## Hard Limits

1. **Every loop has an armed stop rule before its first iteration.** No cap, no loop.
2. **Agents write `plan/current/.ratchet-approve` only on explicit human instruction, never on their own initiative.** The human must state the path, the reason, and the go-ahead in the same turn. The line format is `path | reason | timestamp` with the human's exact reason text transcribed verbatim. A reason containing a `|` character invalidates the line (strict 3-field parse, fails closed). Commit the write immediately, in its own dedicated commit, before any further work proceeds.
3. <!-- rule: oa-runner-budget --> **Budget counters are never reset by an agent.** They live in the loop-state file, are git-tracked, and survive interrupt/resume.
4. **Run-log records are append-only.** Never rewrite a prior iteration's record.

## Toggle Protocol

<!-- rule: oa-runner-toggles --> Before arming any loop, read `ravintio-overrides/loop-toggles.yml` (see `ravintio-north-star/templates/loop-toggles.template.yml`):

- Absent file, absent key, or unreadable/invalid value → the loop is **off**. Emit a one-line warning only for an invalid value on a known key.
- `report-only` → run the loop, write findings/verdicts, block nothing, mutate nothing.
- `on` → verdicts gate progression per the owning skill's rules.

The pipeline never creates or edits `ravintio-overrides/loop-toggles.yml`.

## Loop State (per instance)

Create `plan/current/loop-state-{loop-id}.md` from `ravintio-north-star/templates/loop-state.template.md` when the loop arms. Update and **commit after every iteration**.

While any loop-state file has `status: active`, the `ratchet-check.mjs` hook guards `plan/current/` artifact writes. Set `status: done` or `status: escalated` when the loop exits. Never leave a dead loop armed.

## Stop Rules

Armed on every loop, checked at every DECIDE:

<!-- rule: oa-runner-stop-rules -->
| Rule | Trigger | Action |
|------|---------|--------|
| Pass | The owning skill's pass condition is met | `done`: set state, disarm |
| Iteration cap | iteration == cap (default **3**, the validate-and-accept CI loop uses **5**, a skill may declare its own) | `escalate` |
| no-progress | The same gap/finding survives **2 consecutive iterations** without measurable change | `escalate`: do not spend the remaining cap restating the problem |

## Cycle and escalation

Each iteration does one bounded unit of work and appends one record. Read `references/loop-runner-cycle.md` for the steps and the escalation message.
