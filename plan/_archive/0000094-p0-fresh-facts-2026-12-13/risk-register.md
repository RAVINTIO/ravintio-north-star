---
title: "Risk Register - p0-fresh-facts"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - p0-fresh-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000094-p0-fresh-facts
**Version:** 0.44.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A swap changes an id list that is not a comparison | low | low | The swap fires only when every id in the list names a re-measure section | open |
| R-002 | technical | A section shape changes, so the reader misses a run | low | low | The reader skips the section, and the `Review:` line still flags the old fact | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Each re-measure section keeps its `P0` and `Total` rows | The draft keeps the old fact with a `Review:` line | open |
