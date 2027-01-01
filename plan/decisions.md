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
- **Answer:** "Sound good. Give me very clear steps." (the human in chat, 2027-01-01T18:56:52Z)

## D-002: The review of the trial kit is not clear after 3 rounds. May it go to a fourth round?

- **Row:** 0000122-live-trial
- **Branch:** feat/0000122-live-trial
- **Kind:** check
- **Asked:** 2027-01-01T15:43:57Z
- **Options:**
  - A: Yes. The same reviewer reads the last fix, and the row merges if the verdict is clear and CI is green
  - B: No. The human reads the diff on the branch and decides
  - C: Drop the kit, and ship only the three first-run fixes
- **Recommended:** A: only one low finding was open, and the branch now holds its fix with two tests
- **Answer:** "73s run as many reviews as you like." (the human in chat, 2027-01-01T21:07:46Z)
