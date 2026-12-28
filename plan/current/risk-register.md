---
title: "Risk Register - message-times"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - message-times

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000100-message-times
**Version:** 0.48.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A long tool call sits between the clock read and the message. | low | low | The 2 minute margin covers a short gap. | open |
| R-002 | technical | The warning repeats when a Stop hook sends the agent back to work. | medium | low | The scan starts again at the Stop hook feedback. | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The transcript keeps one `assistant` entry per content block, with a `timestamp`. | The mid-turn check finds nothing and stays silent. | open |
