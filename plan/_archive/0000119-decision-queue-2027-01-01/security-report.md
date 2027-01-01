---
title: "Security Report - decision-queue"
summary: "Findings of the diff review for this bundle."
---
# Security Report - decision-queue

**Feature:** 0000119-decision-queue
**Version:** 0.62.0

**Overall Risk Assessment:** low
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | medium | oversight | `roadmap-rows.mjs` | A waiting row with no question counted as answered, so a row could resume with no answer. The independent review found it | Require one question, and an answer to each | mitigated |
| S-002 | low | oversight | `plan/decisions.md` | A file cannot prove who wrote an answer. The rule says that the agent never writes one the human did not give, and the script quotes chat answers with a time | Read the quoted words in the PR diff | accepted |
| S-003 | low | injection | `decision-queue.mjs` | A question with a line break could add a false `Answer:` field. The script folds each value to one line, and a test covers it | None | mitigated |
| S-004 | informational | live install | `loop-continue.mjs` | The live copy in `.claude/hooks/` is older than the pack source. The harness refused the copy, and the old hook lets a blocked row end the turn as before | The human runs setup | open |

The bundle adds no dependency and no network call. It gives the agent no new right: every stop that needed the human still needs the human.
