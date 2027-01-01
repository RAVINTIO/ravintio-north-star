---
title: "Decisions"
summary: "The questions that only the human can answer."
---
# Decisions

> The agent adds a question here when a row needs the human, and goes on with other work. To answer, write after **Answer:**, or reply in chat. The agent never writes an answer that the human did not give.

## D-001: May the agent start the unattended trial session in a scratch repo on this machine?

- **Row:** 0000123-unattended-trial
- **Branch:** none
- **Kind:** other
- **Asked:** 2027-01-01T15:31:35Z
- **Options:**
  - A: Yes. A second Claude Code session runs with no human, in auto mode, and stops at 30 US dollars. It reaches no GitHub repo
  - B: No. The human runs the command of trial.mjs setup instead, and the agent judges the result
  - C: Drop the trial. Outcome O5 leaves the goal
- **Recommended:** A: it is the only proof that the loop goes on alone in a new repo
- **Answer:**
