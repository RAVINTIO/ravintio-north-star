# Loop runner reference: cycle and escalation

> Read this file before the first iteration of a loop, and when a loop escalates. The `ravintio-loop-runner` `SKILL.md` points here.

## The Iteration Cycle

```
while state.status == active:
  1. ACT      : do one bounded unit of loop work (one critique pass, one fix, one verification)
  2. OBSERVE  : collect the evidence (findings, check output, observed behaviour)
  3. RECORD   : append one run-log record: action, observation, decision
  4. DECIDE   : continue | done | escalate, per the stop rules below
```

One iteration = one record.

## Escalation Format

On `escalate`, populate the state file's Escalation Context section (stop rule hit, outstanding finding, attempts summary, recommended next step). Then emit, using the owning phase's prefix such as `P3 Validate:`:

```
{phase-prefix} Blocked ({loop-id}): {one-line outstanding finding}
Escalation context: plan/current/loop-state-{loop-id}.md
```
