# Independent review - 0000104-merge-guard-reads

**Diff:** d2d2aad967cefb77b0b68f00a9c351b58b53db2b2997e49caa6543d110e7307c
**Reviewer:** the same subagent as round 1, round 2
**Verdict:** clear

## Scope

The reviewer read the whole of commit `576f753b`, backlog entry 0000124, and the corrected texts. `risk-rate.mjs` prints the hash above. The hook and its tests did not change since round 1. The reviewer fed 13 commands to the hook on stdin and compared the results with the new wording.

## Findings

| ID | Severity | Location | Finding | Proof | Status |
|----|----------|----------|---------|-------|--------|
| F-01 | medium | `docs/adr/0094-merge-guard-reads.md:50`, `ravintio-north-star/hooks/enforcement/merge-guard.mjs:18-19` | A redirect, brace, or glob inside the merge call avoids the tripwire, and the texts omitted this. | The ADR now names all three. The hook still exits 0 for `gh pr >/dev/null merge 1 --admin`, `gh pr mer{g,}e 1`, and `gh pr merg[e] 1`. | ADR text: fixed. Hook and its header: accepted |
| F-02 | low | `docs/adr/0094-merge-guard-reads.md:44,47`, `ravintio-north-star/README.md:20` | The texts claimed that every plain read passes. | Both now name the four reads. One sample of each exits 0. `gh repo view` and an `{owner}` path that name a merge exit 2, as the ADR says. | fixed |
| F-03 | low | `ravintio-north-star/hooks/enforcement/merge-guard.mjs:193` | The trim pattern takes quadratic time on a long run of inner spaces. | Round 1 measured 8.6 s (old) and 8.1 s (new), and both hooks blocked. | accepted |

Reasons for the accepted findings:

- **F-01:** The old hook passes the same commands, so this diff opens no new route to a merge. The hook limits the agent, so the human must apply any change to it. Entry 0000124 records the gap, the incomplete header, and a suggested action.
- **F-03:** The old hook has the same delay, and the hook still blocked the tested command. Entry 0000124 records the fix. The effect of a hook timeout remains untested.

The reviewer found no new defect in the commit. One wording point needs no action before the merge. The ADR says that backlog 0000124 "holds the fix", but the entry does not cover aliases or variables. Those two remain standing limits of the hook.

## Areas found sound

These results come from round 1 and still hold, because the hook did not change:

- **Main question:** The hook passes no merge or write that the old hook blocked. The generated set held 37,352 newly passing commands, and none held a write flag or the `graphql` endpoint.
- **Flag lists:** Every listed flag exists in `gh` 2.108.0, and none writes data.
- **Flag parsing:** Joined, grouped, shortened, and quoted write flags stay blocked.
- **Word splitting:** The hook matched Python `shlex` on 1,500 strings. The reviewer checked the zsh rules by reading only.
- **API paths:** Full URLs, percent signs in the path, dot segments, and a second path stay blocked.
- **Merge shapes:** The two patterns did not change.
- **Failure mode:** `guard-run.mjs` turns a crash into a block.
- **Installed copy:** The `.claude/` copy matched the pack source in round 1.
- **Other texts:** `hook-enforcement.md` and the overview match the hook on the reads that pass.

The reviewer changed nothing in the repo and ran no candidate command.
