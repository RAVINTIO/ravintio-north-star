#!/usr/bin/env node
// Moves the first queued goal of plan/north-star.md into the goal (0000103, ADR-0079).
//
// Usage: node goal-next.mjs
//   Run from the repo root at the loop end. The script takes the first bullet of
//   "## Next goals", appends it to "## Goal" as "Then: {goal}", and sets the status to active.
//   A bullet runs to the next bullet. The last bullet leaves "None." in its place.
//
// Exit codes: 0 = moved, 3 = no queued goal and no change, 2 = no readable north star.
// The script never runs a git write.

import { readFileSync, writeFileSync, lstatSync } from 'node:fs';

const FILE = 'plan/north-star.md';

function refuse(message) {
  process.stderr.write(`goal-next: ${message}\n`);
  process.exit(2);
}

// Returns the start and end offsets of a section body, or null.
function section(text, heading) {
  const head = new RegExp(`^## ${heading}[ \\t]*$`, 'm').exec(text);
  if (!head) return null;
  const start = head.index + head[0].length;
  const next = text.slice(start).search(/^## /m);
  return { start, end: next < 0 ? text.length : start + next };
}

let text;
try {
  if (lstatSync(FILE).isSymbolicLink()) refuse(`${FILE} is a symlink`);
  text = readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
} catch {
  refuse(`cannot read ${FILE}`);
}

const queue = section(text, 'Next goals');
const bullets = queue ? text.slice(queue.start, queue.end).split(/^- /m).slice(1) : [];
const goals = bullets.map((b) => b.trim().replace(/\s*\n\s*/g, ' ')).filter((b) => b && !b.includes('{{'));
if (!goals.length) {
  console.log('goal-next: no queued goal');
  process.exit(3);
}
const goal = section(text, 'Goal');
if (!goal) refuse(`${FILE} has no "## Goal" section`);
if (goal.start > queue.start) refuse('"## Next goals" must follow "## Goal"');
if (!/^status:.*$/m.test(text)) refuse(`${FILE} has no status`);

const [first, ...rest] = goals;
const left = rest.length ? rest.map((g) => `- ${g}`).join('\n') : 'None.';
const tail = text.slice(queue.end);
text = `${text.slice(0, queue.start)}\n\n${left}\n${tail ? `\n${tail}` : ''}`;
text = `${text.slice(0, goal.end).trimEnd()}\n\nThen: ${first}\n\n${text.slice(goal.end)}`;
text = text.replace(/^status:.*$/m, 'status: "active"');
writeFileSync(FILE, text);
console.log(`goal-next: ${first}`);
console.log(`Queued: ${rest.length}`);
