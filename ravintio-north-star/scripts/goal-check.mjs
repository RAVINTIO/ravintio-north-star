#!/usr/bin/env node
// Checks the outcomes of the current goal (0000118, ADR-0088).
//
// Usage, run from the repo root:
//   node goal-check.mjs lint
//     Names each open roadmap row that serves no outcome. Names each outcome with no row, no
//     check, a check that proves nothing, or a repeated id. Exit 0 = clean, 1 = findings.
//   node goal-check.mjs run [--timeout seconds]
//     Runs each check in a shell and prints one line per outcome, plus the end of the output of
//     a failed check. The timeout is per check, 900 seconds by default.
//   node goal-check.mjs achieve [--timeout seconds]
//     Does the same. Then it sets "status: achieved" in plan/north-star.md if no check failed.
//     A row that waits for the human holds it back (0000119), and so does an open note (0000121),
//     a planned row, and an active row with no archive. It sets the archived active row to shipped.
//   run and achieve exit 0 = each outcome passed, 1 = a check failed, 3 = no check failed but at
//   least one outcome is unproven, because its check reads "human".
// Exit 2 = no outcomes, a wrong call, or an unreadable file. No file changes then.
//
// An outcome is a row "| O1 | {outcome} | {check} |" under "## Outcomes" in plan/north-star.md,
// where the human writes, or in plan/roadmap.md, where the agent writes. A check is a command in
// code font. Write a pipe in it as "\|". The script runs the commands that the repo's authors
// wrote, as baseline-command.mjs does. It runs no git write.

import { lstatSync, readFileSync, readdirSync, realpathSync, existsSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { notesOf, readSteer } from './steer.mjs';
import { cellsOf, decisionsOf, questionsOf, rowsOf } from '../hooks/enforcement/roadmap-rows.mjs';

const NORTH = 'plan/north-star.md';
const ROADMAP = 'plan/roadmap.md';
const TAIL_LINES = 5;
const OPEN = ['planned', 'active', 'waiting'];
// A command whose last step always passes proves nothing.
const TRIVIAL = /(?:^|;|\|\||&&)\s*(?:true|:|exit 0|echo\b[^;|&]*)\s*$/;

function read(path) {
  try {
    return lstatSync(path).isFile() ? readFileSync(path, 'utf8') : '';
  } catch {
    return '';
  }
}

/** The outcomes of a file's "## Outcomes" table: { id, text, check }. */
export function outcomesOf(text) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((l) => /^## Outcomes\s*$/.test(l));
  if (start < 0) return [];
  const out = [];
  for (const line of lines.slice(start + 1)) {
    if (/^## /.test(line)) break;
    if (!/^\s*\|\s*O\d+\s*\|/.test(line) || line.includes('{{')) continue;
    const [id, outcome = '', check = ''] = cellsOf(line);
    out.push({ id, text: outcome, check: check.replace(/^`+|`+$/g, '').trim() });
  }
  return out;
}

export const readOutcomes = (root = '.') => [...outcomesOf(read(join(root, NORTH))), ...outcomesOf(read(join(root, ROADMAP)))];
const named = (text) => text.match(/\bO\d+\b/g) ?? [];

/** One line per problem in the link between the outcomes, their checks, and the rows. */
export function lintGoal(root = '.') {
  const outcomes = readOutcomes(root);
  const rows = rowsOf(read(join(root, ROADMAP)));
  const ids = outcomes.map((o) => o.id);
  const found = [];
  for (const [i, o] of outcomes.entries()) {
    if (ids.indexOf(o.id) !== i) found.push(o.id + ' appears twice');
    if (!o.check) found.push(o.id + ' has no check. Write a command, or "human"');
    else if (TRIVIAL.test(o.check)) found.push(o.id + ' has a check that proves nothing: ' + o.check);
  }
  for (const r of rows.filter((x) => OPEN.includes(x.status))) {
    const serves = named(r.outcome);
    if (!serves.length) found.push(r.id + ' names no outcome');
    for (const id of serves) if (!ids.includes(id)) found.push(r.id + ' names ' + id + ', which does not exist');
  }
  for (const r of rows.filter((x) => OPEN.includes(x.status))) {
    if (r.vague) found.push(r.id + ' needs something that names no feature id');
    if (r.status === 'waiting' && !questionsOf(r, decisionsOf(read(join(root, 'plan/decisions.md')))).length) found.push(r.id + ' waits with no question in plan/decisions.md');
    for (const id of r.needs) if (!rows.some((x) => x.id.startsWith(id + '-') && x.status !== 'dropped')) found.push(r.id + ' needs ' + id + ', which no open or shipped row holds');
  }
  for (const id of new Set(ids)) if (!rows.some((r) => r.status !== 'dropped' && named(r.outcome).includes(id))) found.push('no row serves ' + id);
  return found;
}

function refuse(message) {
  process.stderr.write('goal-check: ' + message + '\n');
  process.exit(2);
}

function runChecks(outcomes, seconds) {
  // A check can be a node:test run, and this variable would change how it reports.
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  let failed = 0;
  let unproven = 0;
  for (const o of outcomes) {
    if (!o.check || o.check.toLowerCase() === 'human') {
      unproven += 1;
      console.log(o.id + ' unproven: ' + o.text);
      continue;
    }
    const from = Date.now();
    const r = spawnSync(o.check, { shell: true, encoding: 'utf8', env, timeout: seconds * 1000, killSignal: 'SIGKILL', maxBuffer: 64 * 1024 * 1024 });
    if (r.status === 0) {
      console.log(o.id + ' passed (' + Math.round((Date.now() - from) / 1000) + 's): ' + o.text);
      continue;
    }
    failed += 1;
    const why = r.error?.code === 'ETIMEDOUT' ? 'no end after ' + seconds + 's' : 'exit ' + (r.status ?? r.signal ?? r.error?.code);
    console.log(o.id + ' failed (' + why + '): ' + o.text);
    for (const line of ((r.stdout ?? '') + (r.stderr ?? '')).trim().split('\n').slice(-TAIL_LINES)) if (line) console.log('  ' + line.slice(0, 200));
  }
  return failed ? 1 : unproven ? 3 : 0;
}

function setAchieved() {
  const text = readFileSync(NORTH, 'utf8');
  const front = /^---\r?\n[\s\S]*?\r?\n---/.exec(text)?.[0];
  if (!front || !/^status:/m.test(front)) refuse(NORTH + ' has no status');
  writeFileSync(NORTH, front.replace(/^status:[^\r\n]*/m, 'status: "achieved"') + text.slice(front.length));
  console.log('goal-check: status set to achieved');
}

/** True when the run of a row sits in the archive, so only its merge is left. */
const archived = (id) => existsSync('plan/_archive') && readdirSync('plan/_archive').some((f) => f.startsWith(id + '-'));

// main gets no later commit for the last row, so the row closes here. post-squash.mjs adds the link.
function closeRows() {
  const text = read(ROADMAP);
  const open = rowsOf(text).filter((r) => r.status === 'active').map((r) => r.id);
  if (!open.length) return;
  const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const lines = text.replace(/\n+$/, '').split('\n').map((l) => (/^\|\s*\d+\s*\|/.test(l) && open.includes(cellsOf(l)[1]) ? l.replace(/\| *`?active`? *\|([^|]*\|\s*)$/, '| shipped |$1') : l));
  for (const id of open) lines.push('- ' + now + ': ' + id + ' set to shipped (no outcome check failed, and the merge adds the PR link).');
  writeFileSync(ROADMAP, lines.join('\n') + '\n');
  console.log('goal-check: ' + open.join(', ') + ' set to shipped');
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...args] = process.argv.slice(2);
  if (!['lint', 'run', 'achieve'].includes(command)) refuse('usage: goal-check.mjs lint | run | achieve [--timeout seconds]');
  const outcomes = readOutcomes();
  if (!outcomes.length) refuse('no outcomes. Add an "## Outcomes" table to ' + ROADMAP);
  if (command === 'lint') {
    const found = lintGoal();
    for (const f of found) console.log('goal-check: ' + f);
    if (!found.length) console.log('goal-check: clean');
    process.exit(found.length ? 1 : 0);
  }
  const at = args.indexOf('--timeout');
  const seconds = at < 0 ? 900 : Number(args[at + 1]);
  if (!(seconds > 0)) refuse('--timeout needs a number of seconds');
  if (command === 'achieve' && !read(NORTH)) refuse('cannot read ' + NORTH);
  const held = rowsOf(read(ROADMAP)).filter((r) => r.status === 'waiting');
  if (command === 'achieve' && held.length) {
    for (const r of held) console.log('goal-check: ' + r.id + ' waits for the human, so the goal is open');
    process.exit(1);
  }
  const left = command === 'achieve' ? rowsOf(read(ROADMAP)).filter((r) => r.status === 'planned' || (r.status === 'active' && !archived(r.id))) : [];
  if (left.length) {
    for (const r of left) console.log('goal-check: ' + r.id + ' is ' + r.status + ', so the goal is open' + (r.status === 'active' ? '. Archive the run first' : ''));
    process.exit(1);
  }
  const steer = command === 'achieve' ? readSteer() : '';
  if (steer === null) {
    console.log('goal-check: plan/steer.md is not a plain file, so a note can hide there');
    process.exit(1);
  }
  const notes = notesOf(steer);
  if (notes.length) {
    for (const n of notes) console.log('goal-check: the note ' + n.id + ' is open: ' + n.text);
    process.exit(1);
  }
  const code = runChecks(outcomes, seconds);
  if (command === 'achieve' && code !== 1) {
    setAchieved();
    closeRows();
  }
  process.exit(code);
}
