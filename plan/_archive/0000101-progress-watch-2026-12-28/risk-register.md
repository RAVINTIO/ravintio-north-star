---
title: "Risk Register - progress-watch"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - progress-watch

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000101-progress-watch
**Version:** 0.49.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | Each relayed line costs the orchestrator a response. | high | low | The watch covers background runs only. | open |
| R-002 | technical | The GitHub API fails for a short time. | medium | low | The script skips up to 9 failed polls in a row. | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The feature branch is `feat/{feature-id}`, or the caller names it with `--branch`. | The script reports phases only. | open |
