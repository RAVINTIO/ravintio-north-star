---
title: "Risk Register - loop-tail-cut"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - loop-tail-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000093-loop-tail-cut
**Version:** 0.43.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | The drafted notes lose the run context that the agent wrote by hand | medium | low | The script prints a `Review:` line, and the agent adds a note in the same commit | open |
| R-002 | technical | A later edit changes a table shape that the script parses | low | medium | The script refuses with exit 2 and writes nothing, and the test pins each shape | open |
| R-003 | operational | Two comparison runs hide a trend that the wide table showed | low | low | Earlier sections keep the full history | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The baseline and re-measure tables keep their current shape | The script refuses, and the agent writes the record by hand | open |
