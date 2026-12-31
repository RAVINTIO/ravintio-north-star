# Validate reference: docs edit pass

> Read this file when the run changed a user-facing doc. The `ravintio-validate-and-accept` `SKILL.md` points here from its Pack Index, and holds the scope and the size rule.

- The pass reviews each changed doc against `ravintio-north-star/standards/writing-standards.md` for problems a script misses. Examples are items grouped in threes for rhythm, a packed definition, and a restating fragment.
- The pass fixes what it finds. Log each change.
- Loop mechanics follow `ravintio-loop-runner`, with loop id `docs-edit` and a cap of 3. The pass ends only when `node ravintio-north-star/scripts/prose-check.mjs check --files {changed docs}` exits 0.
- After 3 failed cycles, escalate in the loop-runner format.
