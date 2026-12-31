#!/usr/bin/env node
// Appends a RED, GREEN, or Done marker line to the build log (0000575 ADR-0348).
//
// Usage: node build-log-mark.mjs <RED|GREEN|Done> <unit> [--class C --tier T --effort E] [--log path] [-- <check command>]
// GREEN needs the check of the unit after "--". The script runs it with no shell, and logs the
// line only on exit code 0. RED takes the check too, and logs the line only when it fails.
// A check with the wrong result exits 1, prints the end of its output, and changes no file (0000111, ADR-0082).
// RED and GREEN take an optional --class. A unit with no executable check logs class docs (0000580).
//
// The script reads the clock and writes the time itself, so no session types one.
//   RED, GREEN   - {KIND}: {unit} ({time}), or {KIND}: {unit} ({class}, {time}) with --class
//   Done         - Done: {unit} ({class}, {tier}, {effort}, {time}). The three flags are required.
// The kind is not case sensitive. The default log is plan/current/build-log.md.
// The line goes above the "---" divider that precedes a "## Summary" heading, so it stays inside
// the newest phase block (0000630 ADR-0364). With no divider it goes before the heading.
// With no heading it goes at the end.
// A refusal exits 2 with one stderr line and changes no file. A refusal is a bad kind, a GREEN in
// the same second as the unit's latest RED under the test clock (0000032), a malformed RAVINTIO_MARK_CLOCK,
// a missing unit, a typed time in the unit, a missing Done flag, a class outside the five unit classes, an inline
// unit with no earlier RED and GREEN line (0000653), a docs unit with no GREEN line, a log that does not exist, or a symlinked log.
// Under the real clock, that GREEN waits for the next second instead (0000081).

import { readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { hasTypedTime, lockLog, TYPED_TIME } from './build-log-write.mjs';

const KINDS = { red: 'RED', green: 'GREEN', done: 'Done' };
const CLASSES = ['content', 'code', 'test', 'config', 'docs'];

function refuse(message) {
  process.stderr.write(`build-log-mark: ${message}\n`);
  process.exit(2);
}

const positional = [];
const flags = {};
const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const args = cut < 0 ? argv : argv.slice(0, cut);
const check = cut < 0 ? [] : argv.slice(cut + 1);
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const name = args[i].slice(2);
    if (!['class', 'tier', 'effort', 'log'].includes(name)) refuse(`unknown flag ${args[i]}`);
    if (i + 1 >= args.length) refuse(`${args[i]} needs a value`);
    flags[name] = args[++i];
  } else {
    positional.push(args[i]);
  }
}

if (positional.length === 0) refuse('Usage: build-log-mark.mjs <RED|GREEN|Done> <unit>');
const kind = KINDS[positional[0].toLowerCase()];
if (!kind) refuse(`unknown kind ${positional[0]}`);
const unit = positional.slice(1).join(' ').trim();
if (!unit) refuse('the unit is missing');
if (/[\r\n]/.test(unit)) refuse('the unit holds a line break');
if (hasTypedTime(unit)) refuse(TYPED_TIME);
if (kind === 'GREEN' && !check.length) refuse('GREEN needs its check: build-log-mark.mjs GREEN {unit} -- {command}');
if (kind === 'Done' && check.length) refuse('Done takes no check');

// RAVINTIO_MARK_CLOCK replaces the clock for tests, in the ISO-8601 UTC form (0000032).
const clock = process.env.RAVINTIO_MARK_CLOCK;
if (clock !== undefined && clock !== '' && !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(clock)) {
  refuse('RAVINTIO_MARK_CLOCK must be an ISO-8601 UTC time');
}
const now = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
for (const name of ['class', 'tier', 'effort']) {
  if (flags[name] !== undefined && /[\r\n,()]/.test(flags[name])) refuse(`--${name} holds a character that breaks the line`);
}
if (check.length) {
  const r = spawnSync(check[0], check.slice(1), { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.error) refuse(`cannot run the check: ${r.error.message}`);
  const passed = r.status === 0;
  if (passed !== (kind === 'GREEN')) {
    const tail = `${r.stdout}${r.stderr}`.trimEnd().split('\n').slice(-20).join('\n');
    const result = passed ? 'passed, so the unit is not RED' : `failed with ${r.status === null ? `signal ${r.signal}` : `exit code ${r.status}`}`;
    process.stderr.write(`build-log-mark: the check of ${unit} ${result}\n${tail}\n`);
    process.exit(1);
  }
}

// The clock is read after the check, so the line holds the time of the result.
let time = clock || now();
let line;
if (kind === 'Done') {
  for (const need of ['class', 'tier', 'effort']) {
    if (!flags[need]) refuse(`Done needs --${need}`);
  }
  if (!CLASSES.includes(flags.class)) refuse(`the class ${flags.class} is not one of ${CLASSES.join(', ')}`);
  line = `- Done: ${unit} (${flags.class}, ${flags.tier}, ${flags.effort}, ${time})`;
} else {
  line = `- ${kind}: ${unit} (${flags.class ? `${flags.class}, ` : ''}${time})`;
}

const log = flags.log ?? 'plan/current/build-log.md';
if (!lockLog(log)) refuse(`another writer holds ${log}.lock`);
let text;
try {
  if (lstatSync(log).isSymbolicLink()) refuse(`${log} is a symlink`);
  text = readFileSync(log, 'utf8');
} catch {
  refuse(`cannot read ${log}`);
}

if (kind === 'Done' && (flags.tier === 'inline' || flags.class === 'docs')) {
  // An inline unit needs both markers before Done, as check 7 of build-log-check.mjs requires (0000653).
  // A docs unit has no failing test, so it needs GREEN only (0000111).
  const escaped = unit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const word of flags.class === 'docs' ? ['GREEN'] : ['RED', 'GREEN']) {
    if (!new RegExp(`^\\s*(?:[-*]\\s*)?${word}:\\s*${escaped}\\s+\\(`, 'm').test(text)) {
      refuse(`${flags.class === 'docs' ? 'a docs' : 'an inline'} unit needs a "${word}: ${unit}" line before Done`);
    }
  }
}

if (kind === 'GREEN') {
  // A unit runs its check between RED and GREEN, so GREEN never shares the second of its RED (0000032).
  const escaped = unit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const reds = [...text.matchAll(new RegExp(`^\\s*(?:[-*]\\s*)?RED:\\s*${escaped}\\s+\\((?:[^,)]*,\\s*)?([^,)]+)\\)\\s*$`, 'gm'))];
  const last = reds.length ? reds[reds.length - 1][1].trim() : null;
  if (last === time && clock) refuse(`GREEN falls in the same second as "RED: ${unit}". Run the unit's check, then mark GREEN`);
  if (last === time) {
    // Under the real clock the script waits for the next second instead (0000081, ADR-0067).
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1000 - new Date().getMilliseconds() + 5);
    const next = now();
    line = line.replace(`${time})`, `${next})`);
    time = next;
  }
}

const lines = text.split('\n');
const at = lines.findIndex((l) => /^## Summary/.test(l));
if (at >= 0) {
  let insert = at;
  while (insert > 0 && lines[insert - 1].trim() === '') insert--;
  if (insert > 0 && lines[insert - 1].trim() === '---') {
    insert--;
    while (insert > 0 && lines[insert - 1].trim() === '') insert--;
  }
  lines.splice(insert, 0, line);
  writeFileSync(log, lines.join('\n'));
} else {
  writeFileSync(log, text.replace(/\n*$/, '\n') + line + '\n');
}
process.stdout.write(`${line}\n`);
