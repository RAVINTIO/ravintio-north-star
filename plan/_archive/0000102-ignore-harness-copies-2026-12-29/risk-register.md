---
title: "Risk Register - ignore-harness-copies"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - ignore-harness-copies

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000102-ignore-harness-copies
**Version:** 0.50.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | A repo with no `.gitignore` shares its own `AGENTS.md`. | low | low | The doc names the negation rule that keeps the file. | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | No repo file under a listed path needs git. | Git leaves a new file out of a commit. | open |
