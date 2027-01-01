#!/usr/bin/env node
// Keeps the questions for the human in one list, so the loop goes on (0000119, ADR-0089).
//
// Usage, run from the repo root:
//   node decision-queue.mjs ask <feature-id> --kind <schema|security|conflict|check|other>
//     --question <text> --options "A: one | B: two" --recommend "A: reason" [--branch <branch>]
//     Adds an entry to plan/decisions.md and sets the planned or active row to "waiting".
//   node decision-queue.mjs answer <D-001> --words <text>
//     Records what the human said in chat. It refuses an entry that has an answer.
//   node decision-queue.mjs list
//     Prints each question that waits.
//   node decision-queue.mjs next
//     Prints "active {id}" for a row that runs. Else it prints "resume {id} on {branch}" for a
//     waiting row with an answer to each question, or "next {id}" for the first planned row
//     whose needs have shipped. Exit 3 = only questions
//     hold up the open rows, and it lists them. Exit 4 = no open row.
//   node decision-queue.mjs resume <feature-id>
//     Sets a waiting row to "active". It refuses an open question and a second active row.
//   node decision-queue.mjs base
//     Prints the commit before this run started. The next branch starts there, so the merge
//     records of the bundle before it travel along. It refuses a branch that merged main later.
//
// The human may also write an answer in plan/decisions.md. The agent never writes an answer that
// the human did not give. A refusal exits 2 and changes no file. The script runs no git write.
// RAVINTIO_MARK_CLOCK replaces the clock for tests.

import { existsSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { checkText } from '../hooks/enforcement/prose-rules.mjs';
import { steerLines } from './steer.mjs';
import { answeredRow, decisionsOf, freeRow, questionsOf, rowsOf } from '../hooks/enforcement/roadmap-rows.mjs';

const ROADMAP = 'plan/roadmap.md';
const DECISIONS = 'plan/decisions.md';
const KINDS = ['schema', 'security', 'conflict', 'check', 'other'];
const HEADER = [
  '---', 'title: "Decisions"', 'summary: "The questions that only the human can answer."', '---', '# Decisions', '',
  '> The agent adds a question here when a row needs the human, and goes on with other work. To answer, write after **Answer:**, or reply in chat. The agent never writes an answer that the human did not give.', '',
].join('\n');

function refuse(message) {
  process.stderr.write('decision-queue: ' + message + '\n');
  process.exit(2);
}
function read(path) {
  if (!existsSync(path)) return '';
  if (lstatSync(path).isSymbolicLink()) refuse(path + ' is a symlink');
  return readFileSync(path, 'utf8');
}
function now() {
  const clock = process.env.RAVINTIO_MARK_CLOCK;
  if (clock && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(clock)) refuse('RAVINTIO_MARK_CLOCK is not ISO-8601 UTC');
  return clock || new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}
// One line of text, so no value can open a new field or a new entry.
const flat = (text) => text.replace(/\s+/g, ' ').trim();

const [command, ...rest] = process.argv.slice(2);
const flags = {};
const names = [];
for (let i = 0; i < rest.length; i += 1) {
  if (!rest[i].startsWith('--')) names.push(rest[i]);
  else if (i + 1 < rest.length) flags[rest[i].slice(2)] = flat(rest[++i]);
  else refuse(rest[i] + ' needs a value');
}

const roadmap = read(ROADMAP);
const rows = rowsOf(roadmap);
const decisions = decisionsOf(read(DECISIONS));
const waiting = decisions.filter((d) => !d.answer);
const lineOf = (d) => d.id + ' (' + d.row + ', ' + d.kind + '): ' + d.question;

// Returns the roadmap text with a new status for one row and a change-log line.
function withStatus(id, status, note) {
  const lines = roadmap.split('\n');
  const at = lines.findIndex((l) => /^\|\s*\d+\s*\|/.test(l) && rowsOf(l)[0]?.id === id);
  // Cells split at each pipe that no backslash escapes, as the reader does.
  const cells = lines[at].split(/(?<!\\)\|/);
  cells[5] = ' ' + status + ' ';
  lines[at] = cells.join('|');
  return lines.join('\n').replace(/\n*$/, '\n') + '- ' + now() + ': ' + id + ' set to ' + status + ' (' + note + ').\n';
}
function rowFor(id, statuses) {
  const found = rows.find((r) => r.id === id);
  if (!found) refuse('no roadmap row for ' + id);
  if (!statuses.includes(found.status)) refuse('the ' + id + ' row is ' + found.status + ', not ' + statuses.join(' or '));
  return found;
}

if (command === 'ask') {
  const id = names[0];
  if (!id) refuse('no feature id');
  for (const name of ['kind', 'question', 'options', 'recommend']) if (!flags[name]) refuse('--' + name + ' is missing');
  // prose-check.mjs leaves out the file, because it holds the words of the human.
  for (const name of ['question', 'options', 'recommend']) {
    const breaches = checkText(flags[name]);
    if (breaches.length) refuse('--' + name + ': ' + breaches.map((b) => b.rule + ': ' + b.detail).join(' / '));
  }
  if (!KINDS.includes(flags.kind)) refuse('--kind must be one of ' + KINDS.join(', '));
  const options = flags.options.split('|').map((o) => o.trim()).filter(Boolean);
  if (options.length < 2) refuse('--options needs at least two options, with "|" between them');
  rowFor(id, ['planned', 'active', 'waiting']);
  const number = Math.max(0, ...decisions.map((d) => Number(d.id.slice(2)))) + 1;
  const key = 'D-' + String(number).padStart(3, '0');
  const entry = [
    '## ' + key + ': ' + flags.question, '',
    '- **Row:** ' + id, '- **Branch:** ' + (flags.branch ?? 'none'), '- **Kind:** ' + flags.kind, '- **Asked:** ' + now(), '- **Options:**',
    ...options.map((o) => '  - ' + o), '- **Recommended:** ' + flags.recommend, '- **Answer:**', '',
  ].join('\n');
  const text = withStatus(id, 'waiting', key);
  writeFileSync(DECISIONS, (read(DECISIONS) || HEADER).replace(/\n*$/, '\n\n') + entry);
  writeFileSync(ROADMAP, text);
  console.log(key + ' waits for the human, and the row ' + id + ' waits with it');
  console.log('Commit: git add ' + DECISIONS + ' ' + ROADMAP);
} else if (command === 'answer') {
  const found = decisions.find((d) => d.id === names[0]);
  if (!found) refuse('no decision ' + (names[0] ?? 'id given'));
  if (found.answer) refuse(found.id + ' has an answer');
  if (!flags.words) refuse('--words is missing');
  const parts = read(DECISIONS).split(/^(?=## )/m);
  const at = parts.findIndex((p) => p.startsWith('## ' + found.id + ':'));
  parts[at] = parts[at].replace(/^- \*\*Answer:\*\*.*$/m, () => '- **Answer:** "' + flags.words + '" (the human in chat, ' + now() + ')');
  writeFileSync(DECISIONS, parts.join(''));
  console.log(found.id + ' has its answer');
  console.log('Commit: git add ' + DECISIONS);
} else if (command === 'list') {
  for (const d of waiting) console.log(lineOf(d));
  if (!waiting.length) console.log('decision-queue: nothing waits for the human');
} else if (command === 'next') {
  // A note can change which row comes next, so it prints first (0000121, ADR-0091).
  for (const l of steerLines()) console.log(l);
  const busy = rows.find((r) => r.status === 'active');
  const ready = answeredRow(rows, decisions);
  const free = freeRow(rows);
  if (busy) {
    console.log('active ' + busy.id);
  } else if (ready) {
    const own = questionsOf(ready, decisions);
    console.log('resume ' + ready.id + ' on ' + (own.at(-1)?.branch || 'none') + ' (' + own.map((d) => d.id).join(', ') + ')');
  } else if (free) {
    console.log('next ' + free.id);
  } else if (rows.some((r) => ['planned', 'waiting'].includes(r.status))) {
    console.log('decision-queue: no row is free');
    for (const d of waiting) console.log(lineOf(d));
    for (const r of rows) if (r.status === 'waiting' && !questionsOf(r, decisions).length) console.log(r.id + ' waits with no question. Ask it again');
    process.exit(3);
  } else {
    console.log('decision-queue: no open row');
    process.exit(4);
  }
} else if (command === 'resume') {
  const row = rowFor(names[0], ['waiting']);
  if (!questionsOf(row, decisions).length) refuse(row.id + ' has no question in ' + DECISIONS + ', so nobody answered it');
  const open = waiting.filter((d) => d.row === row.id);
  if (open.length) refuse(open.map((d) => d.id).join(', ') + ' has no answer yet');
  const busy = rows.find((r) => r.status === 'active');
  if (busy) refuse(busy.id + ' is active. Finish that run first');
  writeFileSync(ROADMAP, withStatus(row.id, 'active', 'the human answered'));
  console.log(row.id + ' is active again');
} else if (command === 'base') {
  const git = (...args) => {
    const r = spawnSync('git', args, { encoding: 'utf8' });
    return r.status === 0 ? r.stdout.trim() : '';
  };
  const start = git('log', '--diff-filter=A', '--format=%H', 'origin/main..HEAD', '--', 'plan/current/build-log.md').split('\n').at(-1);
  const base = start && git('rev-parse', '--verify', '--quiet', start + '^');
  if (!base) refuse('no commit on this branch starts a run');
  // After a merge of main, the old base lacks the rows that shipped since.
  const shared = git('merge-base', 'HEAD', 'origin/main');
  if (spawnSync('git', ['merge-base', '--is-ancestor', shared, base]).status !== 0) {
    refuse('this branch merged origin/main after the run started. Start the next branch at origin/main, and cherry-pick the record commits');
  }
  console.log(base);
} else {
  refuse('usage: decision-queue.mjs ask | answer | list | next | resume | base');
}
