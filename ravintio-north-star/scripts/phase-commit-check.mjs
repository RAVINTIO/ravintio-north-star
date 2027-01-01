#!/usr/bin/env node
// Refuses a commit of a phase report whose phase is not open yet (0000123, ADR-0093).
//
// Usage: node phase-commit-check.mjs
//   The pre-commit hook runs it from the repo root. It reads the staged files and
//   plan/current/build-log.md. build-log-check.mjs fails on a report with an earlier commit than
//   its phase, and nothing but a rewrite of history repairs that, so the check comes first here.
//
// Exit 1 = a report came too early. Exit 0 = nothing to say, also with no run and outside git.

import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const CURRENT = 'plan/current/';
const LOG = CURRENT + 'build-log.md';
// The files that build-log-check.mjs times, apart from the code of P2.
const PHASES = {
  1: ['requirements/', 'scope.md', 'execution-plan.md', 'risk-register.md', 'story-map.md', 'domain-glossary.md'],
  3: ['verification-report.md', 'security-report.md', 'acceptance-evidence.md'],
  4: ['build-report.md'],
};

if (!existsSync(LOG)) process.exit(0);
const staged = spawnSync('git', ['diff', '--cached', '--name-only', '--no-renames', '--diff-filter=AM', '-z', '--', CURRENT], { encoding: 'utf8' });
if (staged.status !== 0) process.exit(0);
const files = staged.stdout.split('\0').filter(Boolean).map((f) => f.slice(CURRENT.length));
const log = readFileSync(LOG, 'utf8');
let early = false;
for (const [n, names] of Object.entries(PHASES)) {
  if (new RegExp('^### P' + n + ': ', 'm').test(log) || new RegExp('^\\s*(?:[-*]\\s*)?Skipped: P' + n + '\\b', 'm').test(log)) continue;
  const found = files.filter((f) => names.some((name) => (name.endsWith('/') ? f.startsWith(name) : f === name)));
  if (!found.length) continue;
  early = true;
  console.log('phase-commit-check: P' + n + ' is not open, so ' + found.join(', ') + ' must wait. Keep the draft out of the commit. When the phase before it ends, run: node ravintio-north-star/scripts/build-log-phase.mjs next ' + (n - 1));
}
process.exit(early ? 1 : 0);
