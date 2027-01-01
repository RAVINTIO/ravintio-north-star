# Orchestrator reference: exception stops

> Read this file when an exception stop applies or you write a Blocked line. The orchestrator `SKILL.md` points here from its Pack Index.

## Exception Stops

<!-- rule: stops-only-these --> These are the only stops in RAVINTIO North Star. Settle every other open choice yourself and record it in an ADR. Commit all work and push it before the stop. The credential stop is the exception. It leaves the flagged file uncommitted and pushes nothing.

<!-- rule: stops-record-fault --> A record-keeping fault is not a stop. Examples are late markers, a missing log line, or a wrong count. Never change a logged time to hide one. Add a `Correction:` line to the build log and carry on.

<!-- rule: stops-scope --> The Scope column says how far a stop reaches:

- **row:** the stop holds up one roadmap row. Queue the question and go on with a free row, as `north-star-decisions.md` in the `ravintio-north-star` skill sets. Steps 1 and 3 below still apply. A row stop that hits every open row becomes a loop stop.
- **loop:** the stop holds up every row. Follow all the steps below.

1. <!-- rule: stops-log-blocked --> Append `Blocked: {exception} ({ISO-8601 timestamp})` to the build log under the current phase block, and commit it.
2. <!-- rule: stops-print-message --> On a loop stop, print the message for the exception, then wait.
3. <!-- rule: stops-log-resolved --> When the human acts, append `Resolved: {exception} ({ISO-8601 timestamp}, {decision})` to the build log, and commit it.

After the human acts, the run resumes from the build log with no other question.

<!-- rule: stops-pin-update --> A planned pin update is not a rework. If `## Test impact` in the plan names the pinned suite, append `Pin update: {suite file}: {reason} ({ISO-8601 timestamp})` and log no rework. If the plan does not name the suite, the check fails and the step logs a `Rework:` line.

| Exception | Scope | Message |
|-----------|-------|---------|
| A requirement or check still fails after 5 attempts. A failed CI check on the PR counts, and so does a finding of the independent review that is still open after 3 fixes. | row | `P2 Implement: Blocked: {requirement or check} still fails after 5 attempts. Review the escalation and choose the next step.` (P3 uses `P3 Validate:`, P4 uses `P4 Ship:`) |
| A destructive schema operation: drop column, drop table, or rename | row | `P2 Implement: Blocked: destructive schema change proposed at {path}. Approve or reject the migration proposal.` |
| The P3 security review finds an unmitigated critical or high issue | row | `P3 Validate: Blocked: {n} unmitigated critical or high security findings. Approve a mitigation or accept the risk.` |
| A push, PR creation, or merge fails, or no CI check run starts within 10 minutes | loop | `P4 Ship: Blocked: {command} failed with {exact error}. Fix the remote or the credentials, then tell the agent to retry.` (other phases use their own prefix) |
| A possible credential appears in a file the run will commit, or in a PR body | loop | `{prefix} Blocked: possible credential in {path}. Remove it or confirm it is not a secret.` Stop before the commit and before any push. Never print the value. |
| A merge broke `main`, and no revert can heal it, such as after a migration | loop | `Supervise: Blocked: {check} fails on main since PR #{n}, and a revert is not safe because {reason}. Options: {a} or {b}.` |
| <!-- rule: stops-north-star-conflict --> A north-star conflict: a feature would break a limit in `plan/north-star.md`, or the north star can't settle a choice that is hard to reverse | row | `{prefix} Blocked: north-star conflict: {choice or limit}. Options: {a} or {b}. Update plan/north-star.md or name an option.` |

<!-- rule: stops-dependency-agent --> A new library or service is not a stop. Weigh it against the north star's limits and the pack's library standards. Record it in an ADR and add it to the `Approved dependencies` field of `design.md`. A library that breaks a north-star limit is a north-star conflict.

<!-- rule: stops-never-work-round --> The status `Blocked:` follows the phase prefix, as in every status message. Never work round an exception stop. Do not force-push a protected branch, merge, or skip the failing check.
