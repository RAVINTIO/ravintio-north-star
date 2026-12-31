#!/usr/bin/env node
// Prints the size, the cap, and the room of each text under a size cap (0000112, ADR-0083).
//
// Usage: node size-caps.mjs [--low] [--root dir]
//   Run from the repo root. The caps cover these texts:
//   - all skill bodies in ravintio-north-star/skills/ (ADR-0046)
//   - the six main skill bodies (ADR-0043)
//   - the boot template (ADR-0046)
//   - each doc with a words limit in docs/manifest/
//   --low  prints only a text with less than 5% room, or over its cap.
//
// run-start.mjs prints the --low lines, so the agent sees a tight cap before the first edit.
// The size tests import the caps from here. Exit 1 when a text is over its cap, else 0.

import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { countWords, parseManifest } from '../hooks/enforcement/docs-rules.mjs';

export const BODY_CAP = 62100;
export const MAIN_CAP = 53286;
export const BOOT_CAP = 4100;
export const MAIN_SKILLS = [
  'ravintio-north-star',
  'ravintio-orchestrator',
  'ravintio-plan',
  'ravintio-implement',
  'ravintio-validate-and-accept',
  'ravintio-ship',
];
const LOW_SHARE = 0.05;
const PACK = 'ravintio-north-star';

function read(path) {
  try {
    return lstatSync(path).isFile() ? readFileSync(path, 'utf8') : null;
  } catch {
    return null;
  }
}

function names(path) {
  try {
    return readdirSync(path).sort();
  } catch {
    return [];
  }
}

/** One { name, size, cap, unit } per capped text that exists under root. */
export function sizeRows(root = '.') {
  const rows = [];
  const skills = join(root, PACK, 'skills');
  const bodies = names(skills).map((s) => [s, read(join(skills, s, 'SKILL.md'))]).filter(([, t]) => t !== null);
  const add = (name, list, cap) => {
    if (list.length) rows.push({ name, size: list.reduce((n, [, t]) => n + t.length, 0), cap, unit: 'characters' });
  };
  add('all skill bodies', bodies, BODY_CAP);
  add('six main skill bodies', bodies.filter(([s]) => MAIN_SKILLS.includes(s)), MAIN_CAP);
  const boot = `${PACK}/templates/standard-boot.md`;
  const bootText = read(join(root, boot));
  if (bootText !== null) add(boot, [[boot, bootText]], BOOT_CAP);
  for (const file of names(join(root, 'docs/manifest')).filter((f) => f.endsWith('.yml'))) {
    const { value } = parseManifest(read(join(root, 'docs/manifest', file)) ?? '');
    if (!value.doc?.endsWith('.md') || !value.limits?.words) continue;
    const text = read(join(root, value.doc));
    if (text !== null) rows.push({ name: value.doc, size: countWords(text), cap: value.limits.words, unit: 'words' });
  }
  return rows;
}

export const isLow = (row) => row.cap - row.size < row.cap * LOW_SHARE;

const n = (value) => value.toLocaleString('en-US');
export function lineOf({ name, size, cap, unit }) {
  return `${name}: ${n(size)} of ${n(cap)} ${unit}, ${size > cap ? `over by ${n(size - cap)}` : `room ${n(cap - size)}`}`;
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--root');
  const rows = sizeRows(at >= 0 && args[at + 1] ? args[at + 1] : '.');
  for (const row of rows) if (!args.includes('--low') || isLow(row)) console.log(lineOf(row));
  process.exitCode = rows.some((r) => r.size > r.cap) ? 1 : 0;
}
