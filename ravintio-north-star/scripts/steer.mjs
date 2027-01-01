#!/usr/bin/env node
// Keeps the notes that the human leaves for the agent (0000121, ADR-0091).
//
// Usage, run from the repo root:
//   node steer.mjs list
//     Prints each open note of plan/steer.md as "{id}: {text}".
//   node steer.mjs add --words <text>
//     Adds what the human said in chat, when it concerns later work.
//   node steer.mjs done <id> --did <text>
//     Moves the note under "## Done" with the time and what the agent did.
//
// The human writes in any form. Each bullet, heading, and loose paragraph is a note, wherever it
// stands. Only a ticked box and a line that `done` wrote, with its time, count as done. The id comes from the text, so a new note never
// changes the id of another. A refusal exits 2 and changes no file. The script runs no git write.
// RAVINTIO_MARK_CLOCK replaces the clock for tests.

import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const STEER = 'plan/steer.md';
const HEADER = [
  '---', 'title: "Steer"', 'summary: "Notes from the human for the agent."', '---', '# Steer', '',
  '> Write a line under Notes at any time, in your own words. The agent reads it at the next phase, acts on it, and moves it under Done with what it did.', '',
  '## Notes', '', '## Done', '',
].join('\n');

// The lines that this script writes, and that hold no note.
const OWN = /^(# Steer|## Notes|## Done|> Write a line under Notes\b.*|<!--.*-->)\s*$/i;
const CLOSED = /^- \d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z: ".*" Did: /;

const flat = (text) => text.replace(/\s+/g, ' ').trim();

/** The open notes of a steer file: { id, text, from, to }, with the line range of each. */
export function notesOf(text) {
  const lines = text.split(/\r?\n/);
  let at = 0;
  if (lines[0] === '---') at = Math.max(0, lines.indexOf('---', 1) + 1);
  const notes = [];
  let note = null;
  for (; at < lines.length; at += 1) {
    const line = lines[at];
    if (!line.trim() || OWN.test(line) || CLOSED.test(line)) { note = null; continue; }
    const bullet = /^ ?(?:[-*+]|\d+[.)])\s+(\[[ xX]\]\s+)?(.*)$/.exec(line);
    // A loose line below a ticked box is a note of its own. An indented one belongs to the box.
    if (bullet || !note || /^#/.test(line) || (note.ticked && /^\S/.test(line))) {
      note = { text: bullet ? bullet[2] : line, from: at, to: at, ticked: /x/i.test(bullet?.[1] ?? '') };
      notes.push(note);
    } else {
      note.text += ' ' + line;
      note.to = at;
    }
  }
  return notes.filter((n) => !n.ticked && flat(n.text)).map((n) => {
    const words = flat(n.text);
    return { id: createHash('sha256').update(words).digest('hex').slice(0, 6), text: words, from: n.from, to: n.to };
  });
}

/** The steer file, or '' when it is missing. Null when it is not a plain file. */
export function readSteer() {
  try {
    return lstatSync(STEER).isFile() ? readFileSync(STEER, 'utf8') : null;
  } catch {
    return '';
  }
}

/** The lines that a loop script prints for the open notes, or none. */
export function steerLines() {
  const text = readSteer();
  if (text === null) return ['Steering notes: ' + STEER + ' is not a plain file, so nobody can read it'];
  const notes = notesOf(text);
  if (!notes.length) return [];
  return ['Steering notes: ' + notes.length + '. Act on each one now, as north-star-steering.md sets', ...notes.map((n) => '  ' + n.id + ': ' + n.text)];
}

function refuse(message) {
  process.stderr.write('steer: ' + message + '\n');
  process.exit(2);
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...rest] = process.argv.slice(2);
  const at = rest.findIndex((a) => a.startsWith('--'));
  const value = at < 0 ? '' : flat(rest[at + 1] ?? '');
  const flag = at < 0 ? '' : rest[at];
  const text = readSteer();
  if (text === null) refuse(STEER + ' is not a plain file');
  const clock = process.env.RAVINTIO_MARK_CLOCK;
  if (clock && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(clock)) refuse('RAVINTIO_MARK_CLOCK is not ISO-8601 UTC');
  const time = clock || new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const notes = notesOf(text);

  if (command === 'list' && !rest.length) {
    for (const n of notes) console.log(n.id + ': ' + n.text);
    if (!notes.length) console.log('steer: no open note');
  } else if (command === 'add' && flag === '--words' && value && rest.length === 2) {
    const lines = (text || HEADER).replace(/\n*$/, '\n').split('\n');
    let end = lines.findIndex((l) => /^## Done\s*$/i.test(l.trimEnd()));
    if (end < 0) end = lines.length - 1;
    while (end > 0 && !lines[end - 1].trim()) end -= 1;
    const heading = /^(#|>)/.test(lines[end - 1] ?? '') ? [''] : [];
    // A tick box at the start of the words would close the note at once.
    const entry = '- ' + value.replace(/^\[(?=[ xX]\])/, '\\[');
    const made = notesOf(entry)[0];
    if (!made) refuse('the words read as a closed note. Put them another way');
    lines.splice(end, 0, ...heading, entry);
    mkdirSync('plan', { recursive: true });
    writeFileSync(STEER, lines.join('\n'));
    console.log('steer: added ' + made.id);
    console.log('Commit: git add ' + STEER);
  } else if (command === 'done' && flag === '--did' && value && at === 1) {
    const note = notes.find((n) => n.id === rest[0]);
    if (!note) refuse('no open note ' + rest[0]);
    const lines = text.replace(/\n*$/, '\n').split('\n');
    lines.splice(note.from, note.to - note.from + 1);
    let done = lines.join('\n');
    if (!/^## Done\s*$/im.test(done)) done = done.replace(/\n*$/, '\n\n## Done\n');
    writeFileSync(STEER, done.replace(/\n*$/, /^- .*\n*$/.test(done.split(/^## Done\s*$/im)[1].trim().split('\n').at(-1)) ? '\n' : '\n\n') + '- ' + time + ': "' + note.text + '" Did: ' + value + '\n');
    console.log('steer: closed ' + note.id + '. ' + (notes.length - 1) + ' left');
    console.log('Commit: git add ' + STEER);
  } else {
    refuse('usage: steer.mjs list | add --words <text> | done <id> --did <text>');
  }
}
