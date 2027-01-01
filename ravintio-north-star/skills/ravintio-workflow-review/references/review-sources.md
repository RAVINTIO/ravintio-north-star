# Workflow review reference: sources

> Read this file before you read the records of a run. The `ravintio-workflow-review` `SKILL.md` points here.

| Source | Path | What to take |
|--------|------|--------------|
| Build log | `plan/_archive/{run}/build-log.md` | Phase times, markers, `Blocked:`, `Rework:`, self-corrections, `CI duration`, `Merged` |
| Build report | `plan/_archive/{run}/build-report.md` | Self-corrections, suggestions, workflow governance, dispatch table |
| Verification and evidence | `plan/_archive/{run}/verification-report.md`, `acceptance-evidence.md` | Criteria that did not run live, and why |
| Changelog | `plan/changelog/{run}-{date}.md` | Deviations |
| ADRs | `docs/adr/` | Choices the agent made, and their revisions |
| Hook blocks | The session transcript, when the review runs in the same session | Each hook that blocked a call, and the command shape |
| CI markers | The `CI duration` lines and the PR check runs | Failed or slow checks |
| Backlog | `plan/backlog/` | Open entries, so no gap is filed twice |
