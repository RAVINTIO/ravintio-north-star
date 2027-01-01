#!/usr/bin/env node
// Prints the state of the loop on one page for the human (0000121, ADR-0091).
//
// Usage, run from the repo root:
//   node digest.mjs [--since <24h | 7d | 2027-01-01 | 2027-01-01T09:00:00Z>]
//     Now: the active row and its phase, and the open notes.
//     Waits for the human: each question with no answer, with its options.
//     Worth a look: for each bundle that merged in the window, the verdict of its independent
//       review, its deviations, and each finding that the agent accepted or left open. A bundle
//       with none of these stays out. The ADRs of the bundle follow.
//     Shipped: the bundles that merged in the window. Next: the free rows in order.
//   The default window is 24 hours.
//
// The script reads local files only, writes none, and runs no git command.
// Exit 2 = no roadmap or a malformed time. RAVINTIO_MARK_CLOCK replaces the clock for tests.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { answeredRow, cellsOf, decisionsOf, openNeeds, rowsOf } from '../hooks/enforcement/roadmap-rows.mjs';
import { notesOf, readSteer } from './steer.mjs';

const NEXT = 5;

function refuse(message) {
  process.stderr.write('digest: ' + message + '\n');
  process.exit(2);
}
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
const list = (path) => (existsSync(path) ? readdirSync(path).sort() : []);

const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--since')) refuse('usage: digest.mjs [--since <24h | 7d | date>]');
const now = Date.parse(process.env.RAVINTIO_MARK_CLOCK || new Date().toISOString());
const since = args[1] ?? '24h';
const span = /^(\d{1,4})([hd])$/.exec(since);
const from = span ? now - Number(span[1]) * (span[2] === 'h' ? 3_600_000 : 86_400_000) : /^\d{4}-\d{2}-\d{2}/.test(since) ? Date.parse(since) : NaN;
if (Number.isNaN(from) || Number.isNaN(now)) refuse('--since takes 24h, 7d, a date, or an ISO-8601 time');
const roadmap = read('plan/roadmap.md');
if (!roadmap) refuse('plan/roadmap.md is missing');
const rows = rowsOf(roadmap);
const prOf = (id) => /\]\((https?:[^)\s]+)\)/.exec(roadmap.split('\n').find((l) => l.includes('| ' + id + ' |')) ?? '')?.[1] ?? 'no PR link';
const iso = (ms) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, 'Z');

// Each shipped bundle in the window, newest first.
const archives = list('plan/_archive');
const shipped = rows.filter((r) => r.status === 'shipped').flatMap((r) => {
  const dir = archives.filter((a) => a.startsWith(r.id + '-')).at(-1);
  const merged = dir && /^- Merged: PR #\d+ \(([^)]+)\)/m.exec(read(join('plan/_archive', dir, 'build-log.md')))?.[1];
  const at = Date.parse(merged ?? '');
  return at >= from && at <= now ? [{ ...r, dir: join('plan/_archive', dir), at }] : [];
}).sort((a, b) => b.at - a.at);

const adrs = list('docs/adr').filter((f) => f.endsWith('.md')).map((f) => ({ path: 'docs/adr/' + f, text: read('docs/adr/' + f) }));
const findings = (path) => read(path).split('\n').filter((l) => /^\|\s*[FS]-\d+\s*\|/.test(l)).map(cellsOf)
  .map((c) => ({ id: c[0], severity: c[1], about: c[0].startsWith('F') ? c[3] : c[4], status: c.filter(Boolean).at(-1) ?? '' }))
  .filter((f) => /^(accepted|open)/i.test(f.status));
function looks(row) {
  const out = [];
  const review = read(join(row.dir, 'independent-review.md'));
  if (review) out.push('A fresh reviewer read the diff. Verdict: ' + (/^\*\*Verdict:\*\*\s*(.+)$/m.exec(review)?.[1].trim() ?? 'none'));
  const changelog = list('plan/changelog').filter((f) => f.startsWith(row.id + '-')).at(-1);
  const deviations = /^## Deviations\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(changelog ? read('plan/changelog/' + changelog) : '')?.[1] ?? '';
  for (const l of deviations.split('\n')) if (/^- /.test(l) && !/^- none\b/i.test(l)) out.push('Deviation: ' + l.slice(2).trim());
  for (const file of ['independent-review.md', 'security-report.md']) {
    for (const f of findings(join(row.dir, file))) out.push('Finding ' + f.id + ' (' + f.severity + ', ' + f.status.toLowerCase() + '): ' + f.about);
  }
  const own = adrs.filter((a) => new RegExp('^\\*\\*Feature:\\*\\*\\s*`?' + row.id + '`?\\s*$', 'm').test(a.text)).map((a) => a.path);
  if (out.length) out.push('Decisions: ' + (own.join(', ') || 'no ADR'));
  return out;
}

const print = (name, lines, none) => console.log('\n## ' + name + '\n\n' + (lines.length ? lines.join('\n') : none));
console.log('# Digest since ' + iso(from));

const active = rows.find((r) => r.status === 'active');
const phase = [...read('plan/current/build-log.md').matchAll(/^### (P[0-4]: .+)$/gm)].at(-1)?.[1];
const notes = notesOf(readSteer() ?? '');
print('Now', [
  ...(active ? ['- ' + active.id + (phase ? ', ' + phase : '') + ': ' + active.outcome] : []),
  ...notes.map((n) => '- Note not read yet: ' + n.text),
], 'No row is active.');

const decisions = decisionsOf(read('plan/decisions.md'));
const questions = decisions.filter((d) => !d.answer);
const parts = read('plan/decisions.md').split(/^(?=## )/m);
print('Waits for the human', questions.flatMap((d) => {
  const part = parts.find((p) => p.startsWith('## ' + d.id + ':')) ?? '';
  const options = /^- \*\*Options:\*\*([\s\S]*?)^- \*\*Answer:/m.exec(part)?.[1].replace(/\*\*/g, '').split('\n').map((l) => l.trim().replace(/^- /, '')).filter(Boolean) ?? [];
  return ['- ' + d.id + ' (' + d.row + '): ' + d.question, ...options.map((o) => '  - ' + o)];
}), 'Nothing.');

print('Worth a look', shipped.flatMap((r) => {
  const found = looks(r);
  return found.length ? ['- ' + r.id + ', ' + prOf(r.id), ...found.map((f) => '  - ' + f)] : [];
}), 'Nothing.');
print('Shipped', shipped.map((r) => '- ' + iso(r.at) + ' ' + r.id + ', ' + prOf(r.id) + ': ' + r.outcome), 'Nothing in this window.');
const planned = rows.filter((r) => r.status === 'planned');
const answered = answeredRow(rows, decisions);
print('Next', [...(answered ? ['- ' + answered.id + ': ' + answered.outcome + ' [has its answer]'] : []), ...planned.slice(0, NEXT).map((r) => '- ' + r.id + ': ' + r.outcome + (openNeeds(r, rows).length ? ' [not free yet]' : ''))], 'No planned row.');
if (planned.length > NEXT) console.log('- and ' + (planned.length - NEXT) + ' more');
console.log('\nTo steer, write a line in plan/steer.md or say it in chat.');
