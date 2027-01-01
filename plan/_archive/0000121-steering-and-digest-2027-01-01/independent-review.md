# Independent review - 0000121-steering-and-digest

**Diff:** d0fecf06d3f796dd4209c37bd1f19660f97447bc88b9f493853396301797ac1c
**Reviewer:** a subagent with a fresh context in round 1, round 3
**Verdict:** clear

## Scope

The reviewer read fix commit 54a3077, which changes `steer.mjs` and its tests. Every probe from rounds 1 and 2 ran again. New probes covered ten forms of `add`, ticked boxes with wrapped lines, CRLF files, and notes that contain quotes or `Did:`. `risk-rate.mjs rate` prints the same hash. The full suite in a scratch clone ran 532 tests: 530 passed, 0 failed, and 2 skipped. `prose-check.mjs check` passes. The new probes are in `/private/tmp/claude-501/s/463020345656/scratchpad/rev63/x.sh`.

## Findings

All paths are under `ravintio-north-star/`.

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | high | `scripts/steer.mjs:43` | A note under `## Done` got lost | `list` prints `use Postgres` | fixed |
| F-02 | high | `scripts/steer.mjs:29` | Lines that start with `#` or `>` got lost | `list` prints all three probe lines | fixed |
| F-03 | high | `scripts/run-start.mjs:193` | The run start hid notes | `run-start.mjs` prints the note | fixed |
| F-04 | medium | `scripts/digest.mjs:60` | The digest claimed a clear review | It prints `Verdict: findings open` | fixed |
| F-05 | medium | `scripts/digest.mjs:68` | Deviations had no ADR | It prints `docs/adr/0009-x.md` | fixed |
| F-06 | medium | `scripts/resume-detect.mjs:151` | An achieved goal hid notes | It prints `steering notes: 1` | fixed |
| F-07 | medium | `scripts/digest.mjs:99` | An answered row was missing | Next lists it with `[has its answer]` | fixed |
| F-08 | low | `hooks/enforcement/prose-on-write.mjs:25` | The hook checked the human's words | The payload prints nothing | fixed |
| F-09 | low | `scripts/steer.mjs:105` | A leading tick box crashed `add` | Exit 0, and the note stays open | fixed |
| F-10 | low | `scripts/goal-check.mjs:148` | `achieve` ignored a symlink | Exit 1, and the status stays `active` | fixed |
| F-11 | low | `scripts/steer.mjs:30` | `add` lost words that start with an ISO time, then crashed | `add` exits 0, and `list` prints `start the release`. Words in the full closed shape exit 2, and no file changes. | fixed |
| F-12 | low | `scripts/steer.mjs:46` | A loose line below a ticked box got lost | `list` prints `use Postgres`, also in a CRLF file. An indented line stays with its box. | fixed |

## Areas found sound

- `add` keeps every other probed form open, including `[x]` alone, `## Done`, `---`, and an HTML comment.
- `done` closes a note whose words or `--did` text hold quotes and `Did:`. The closed line stays closed.
- A wrapped line below an open bullet still joins that bullet.
- `done` closes each form of note that stands below `## Done`, and `add` works afterwards.

The reviewer changed nothing in the repo, and `git status` is clean.
