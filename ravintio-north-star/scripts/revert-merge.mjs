#!/usr/bin/env node
// Prepares the revert of a merge that broke main (0000120, ADR-0090).
//
// Usage, run from the repo root on a clean tree:
//   node revert-merge.mjs <feature-id> <merge-sha> [--no-fetch]
//   The script fetches origin, and cuts hotfix/{first 7 digits}-revert from origin/main. It takes
//   the squash commit back in one commit. It keeps the records and the version, because the run
//   happened and a version never goes down: plan/, docs/adr/, docs/decisions-index.md, and each
//   file in version-files.txt.
//
// It refuses a commit outside origin/main, a commit with two parents, and one that holds a
// migration, because a code revert does not take data back. It never pushes and never merges.
// Exit 0 = the branch is ready. Exit 1 = a conflict or a failed commit, and the old branch is
// back. Exit 2 = a refusal with no change.

import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCHEMA } from './risk-rate.mjs';

const MAIN = 'origin/main';
const raw = (...args) => spawnSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const git = (...args) => raw(...args).stdout.trim();
function refuse(message) {
  process.stderr.write('revert-merge: ' + message + '\n');
  process.exit(2);
}

const [fid, sha, ...rest] = process.argv.slice(2);
if (!/^\d{7}-[a-z0-9]+(-[a-z0-9]+)*$/.test(fid ?? '')) refuse('usage: revert-merge.mjs <feature-id> <merge-sha> [--no-fetch]');
if (!/^[0-9a-f]{40}$/.test(sha ?? '')) refuse('the sha must be 40 hex characters');
if (rest.some((a) => a !== '--no-fetch')) refuse('unknown argument ' + rest[0]);
if (!rest.length && raw('fetch', '-q', 'origin').status !== 0) refuse('git fetch failed');
if (raw('status', '--porcelain').status !== 0) refuse('this folder is no git repo');
if (git('status', '--porcelain')) refuse('the tree has uncommitted work. Commit it first');
if (raw('merge-base', '--is-ancestor', sha, MAIN).status !== 0) refuse(sha.slice(0, 7) + ' is not on ' + MAIN);
if (git('rev-list', '--parents', '-n', '1', sha).split(' ').length !== 2) refuse(sha.slice(0, 7) + ' is not a squash commit');
const touched = git('diff-tree', '--no-commit-id', '--name-only', '--no-renames', '-r', sha).split('\n');
const migrations = touched.filter((p) => SCHEMA.test(p) && !/^(plan|docs)\//.test(p));
if (migrations.length) refuse('the merge holds a migration, and a code revert does not take data back: ' + migrations.slice(0, 5).join(', '));

const branch = 'hotfix/' + fid.slice(0, 7) + '-revert';
if (git('branch', '--list', branch)) refuse(branch + ' exists');
const old = git('branch', '--show-current') || git('rev-parse', 'HEAD');
const list = join(dirname(fileURLToPath(import.meta.url)), '../version-files.txt');
const versions = existsSync(list) ? readFileSync(list, 'utf8').split(/\r?\n/).filter((l) => l && !l.startsWith('#')).map((l) => l.replace(/^[?=] /, '').trim()) : [];

// The tree was clean at the start, so a reset here drops only what this script did.
function undo(message) {
  raw('reset', '-q', '--hard', 'HEAD');
  raw('checkout', '-q', old);
  raw('branch', '-D', branch);
  process.stderr.write('revert-merge: ' + message + '\n');
  process.exit(1);
}
const cut = raw('checkout', '-q', '--no-track', '-b', branch, MAIN);
if (cut.status !== 0) refuse('cannot cut ' + branch + ': ' + cut.stderr.trim());
raw('revert', '--no-commit', sha);
for (const path of ['plan', 'docs/adr', 'docs/decisions-index.md', ...versions]) {
  if (git('ls-tree', 'HEAD', '--', path)) raw('restore', '--source=HEAD', '--staged', '--worktree', '--', path);
}
const conflicts = git('diff', '--name-only', '--diff-filter=U');
if (conflicts) undo('later work conflicts with the revert in ' + conflicts.split('\n').join(', ') + '. Fix forward on a feat/ branch');
if (raw('diff', '--cached', '--quiet').status === 0) undo('the merge changed records only, so a revert changes nothing');
const made = raw('commit', '-q', '-m', fid.slice(0, 7) + ': Revert the merge that broke main', '-m', 'This takes back ' + sha + '. The records and the version stay.');
if (made.status !== 0) undo('the commit failed: ' + (made.stdout + made.stderr).trim().split('\n').slice(-3).join(' '));
console.log('revert-merge: ' + branch + ' is ready at ' + git('rev-parse', '--short', 'HEAD'));
console.log('Next: run the suite, push the branch, and raise its PR');
