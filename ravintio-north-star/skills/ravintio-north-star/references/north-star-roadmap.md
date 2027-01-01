# North-star reference: write the roadmap

> Read this file when `plan/roadmap.md` does not exist, or when a goal starts. The `ravintio-north-star` `SKILL.md` points here from its Pack Index.

### Step 2: Write the roadmap

Skip to the opening brief if `plan/roadmap.md` exists and holds outcomes for the goal.

1. <!-- rule: ns-outcomes --> Write the outcomes of the goal under `## Outcomes`, as `O1`, `O2`, and so on. Each one states what a user can do at the end.
   - Give each outcome a check: one command that fails today and passes when the outcome holds. Prefer a run of the real software over a unit test.
   - A check leaves no trace in production data, and it needs no credential.
   - Write `human` only when no command can decide, as for taste. The report lists that outcome as unproven.
   - Use the outcomes in `plan/north-star.md` as they are, and do not repeat them.
   - Never weaken a check to make it pass. Log each change to a check in the change log, with its reason.
2. Split the goal into features that each ship one visible outcome. Prefer thin vertical slices. Put the walking skeleton first.
   - <!-- rule: ns-bundle-rows --> Group them into bundles, one per row. A bundle holds about four features, or up to ten small fixes. Name each feature in the Outcome cell, after the id of the outcome it serves, as in `O1: a booking form`.
   - <!-- rule: ns-row-needs --> If a row can't start before another one ships, end its Outcome cell with `(needs 0000118)`. Leave it out when the order is only a preference, so a row that waits holds up no more than it must.
   - Give a row to one feature alone only when later features need it merged first.
3. Reserve one feature id per row with `node ravintio-north-star/scripts/reserve-id.mjs {count} --commit`.
4. Write `plan/roadmap.md` from the template. Every row starts `planned`.
5. Record the split in an ADR with `Decided by: agent` and the other splits you weighed.
6. Commit the roadmap on its own.

## Opening brief

<!-- rule: ns-opening-brief --> Print one brief at the start of each goal, then go on. Never wait for a reply. Keep it under 15 lines:

- the goal in one sentence
- each outcome with its check
- the bundles in order
- each assumption that is costly to reverse, with what the agent does if nobody objects
- how to steer: a line in `plan/steer.md` or a chat message, and `digest.mjs` for the state

Write the same assumptions under `## Assumptions` in the roadmap. A reply from the human changes the roadmap before the next row starts.
