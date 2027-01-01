#!/usr/bin/env node
// Rates the diff of a branch by what it touches, and gates a risky one (0000120, ADR-0090).
//
// Usage, run from the repo root:
//   node risk-rate.mjs rate [--base origin/main]
//     Prints "risk: high|medium|low", one "reason:" line per cause, and "diff: {hash}".
//   node risk-rate.mjs gate [--base origin/main]
//     Exit 0 for a low or medium diff, and for a high one with a clear review of the same code.
//     Exit 1 for uncommitted code, and for a high diff with no review, a review of older code,
//     or a verdict other than "clear".
//   Exit 2 = git cannot read the diff.
//
// High covers schema files, sign-in and access, money, delivery, guards, dependencies, weaker
// tests, and more than 1,000 changed code lines. A repo adds path globs, one per line, in
// ravintio-overrides/risk-paths.txt. It can't remove one. Low means docs, records, tests, and
// version bumps only.
//
// The review is independent-review.md in plan/current/, or in an archive that the branch adds.
// Its "**Diff:**" line holds the hash. The hash covers each changed line outside plan/ and docs/,
// apart from a version bump, so a later code change makes the review stale.
// The script writes no file and runs no git write.

import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { globToRegex } from '../hooks/enforcement/docs-rules.mjs';

const OWN_PATHS = 'ravintio-overrides/risk-paths.txt';
const LARGE = 1000;
const MAX_PATHS = 5;
/** A path that changes stored data or its shape. */
export const SCHEMA = /(^|\/)(migrations?|schemas?)\/|\.sql$|(^|\/)schema\.[a-z]+$/i;
const word = (list) => new RegExp('(^|[/._-])(' + list + ')([/._-]|$)', 'i');
const PATHS = [
  ['schema or stored data', SCHEMA],
  ['sign-in or access', word('auth|authn|authz|oauth|oidc|saml|sso|login|signin|signup|sessions?|passwords?|permissions?|acl|rbac|roles?|jwt|crypto|secrets?|credentials?')],
  ['money', word('payments?|billing|invoices?|checkout|refunds?|payouts?|pricing|subscriptions?')],
  ['delivery', /^\.github\/|^\.gitlab-ci|(^|\/)(Dockerfile[^/]*|docker-compose[^/]*|Jenkinsfile)$|\.tf$|(^|\/)(terraform|helm|k8s|deploy|infra)\//i],
  ['guard', /(^|\/)(hooks|\.claude|ravintio-overrides)\/|(^|\/)(CLAUDE|AGENTS)\.md$|(^|\/)scripts\/(risk-rate|goal-check|decision-queue|run-archive)\.mjs$/],
  ['dependency', /(^|\/)(package(-lock)?\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|requirements[^/]*\.txt|pyproject\.toml|poetry\.lock|uv\.lock|go\.(mod|sum)|Cargo\.(toml|lock)|Gemfile(\.lock)?|pom\.xml|build\.gradle(\.kts)?|composer\.(json|lock)|[^/]+\.csproj)$/],
];
const TEST_PATH = /(^|\/)(tests?|__tests__|specs?|e2e)\/|[._-](test|spec)\.[a-z]+$|_test\.[a-z]+$/i;
const SKIP = /\.(?:skip|only|todo)\s*\(|\b(?:xit|xtest|xdescribe|fit|fdescribe)\s*\(|@pytest\.mark\.(?:skip|xfail)|\bt\.Skip\(|@(?:Disabled|Ignore)\b|#\[ignore|\bskip:\s*true/;
const ASSERT = /\b(?:assert\w*|expect|should)\b/;
// Only the own version of a manifest. A lock file also holds the versions of its dependencies.
const VERSIONED = /(^|\/)(package\.json|product\.yml|component\.yml|pyproject\.toml|Cargo\.toml|about\.md)$/;
const VERSION_LINE = /^\s*"?version"?\s*[:=]\s*["']?\d+\.\d+[\w.+-]*["']?,?\s*$/;
const RECORD = /^(plan|docs)\//;
const DOC = (path) => RECORD.test(path) || (/\.(md|txt)$/.test(path) && !/(^|\/)skills\//.test(path));

function git(args) {
  const r = spawnSync('git', ['-c', 'core.quotepath=off', ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0) {
    process.stderr.write('risk-rate: git ' + args[0] + ' failed: ' + (r.stderr || '').trim().split('\n')[0] + '\n');
    process.exit(2);
  }
  return r.stdout;
}

/** The changed files of a zero-context diff: { path, added, removed, other, deleted }. */
export function parseDiff(text) {
  const out = [];
  let file = null;
  let index = '';
  let left = 0;
  let right = 0;
  for (const line of text.split('\n')) {
    // Inside a hunk, its line counts say what is content, whatever the text looks like.
    if (left > 0 && line.startsWith('-')) { file.removed.push(line.slice(1)); left -= 1; continue; }
    if (right > 0 && line.startsWith('+')) { file.added.push(line.slice(1)); right -= 1; continue; }
    const start = /^diff --git (?:"?a\/)(.*?)"? "?b\/(.*?)"?$/.exec(line);
    if (start) {
      file = { path: start[2], added: [], removed: [], other: [], deleted: false };
      out.push(file);
      continue;
    }
    const hunk = /^@@ -\d+(?:,(\d+))? \+\d+(?:,(\d+))? @@/.exec(line);
    if (hunk) { left = Number(hunk[1] ?? 1); right = Number(hunk[2] ?? 1); continue; }
    if (!file) continue;
    if (line.startsWith('index ')) index = line;
    else if (line.startsWith('deleted file')) { file.deleted = true; file.other.push(line); }
    else if (/^(old|new) mode|^new file/.test(line)) file.other.push(line);
    else if (line.startsWith('Binary files')) file.other.push(index);
  }
  return out;
}

const real = (file) => {
  const keep = (l) => !(VERSIONED.test(file.path) && VERSION_LINE.test(l));
  return { ...file, added: file.added.filter(keep), removed: file.removed.filter(keep) };
};
const changed = (f) => f.added.length + f.removed.length + f.other.length > 0;

/** { level, reasons, hash } of a parsed diff. */
export function rate(files, own = []) {
  const live = files.map(real).filter(changed);
  const code = live.filter((f) => !RECORD.test(f.path));
  const reasons = [];
  const add = (name, list) => {
    if (list.length) reasons.push(name + ': ' + list.slice(0, MAX_PATHS).join(', ') + (list.length > MAX_PATHS ? ', and ' + (list.length - MAX_PATHS) + ' more' : ''));
  };
  const tests = code.filter((f) => TEST_PATH.test(f.path));
  const body = code.filter((f) => !TEST_PATH.test(f.path));
  for (const [name, pattern] of PATHS) add(name, body.filter((f) => pattern.test(f.path)).map((f) => f.path));
  add('path that this repo lists', live.filter((f) => own.some((re) => re.test(f.path))).map((f) => f.path));
  const count = (f, key, re) => f[key].filter((l) => re.test(l)).length;
  const weaker = tests.filter((f) => f.deleted || count(f, 'added', SKIP) > count(f, 'removed', SKIP) || count(f, 'removed', ASSERT) > count(f, 'added', ASSERT));
  add('weaker test', weaker.map((f) => f.path));
  const size = body.filter((f) => !DOC(f.path)).reduce((n, f) => n + f.added.length + f.removed.length, 0);
  if (size > LARGE) reasons.push('large diff: ' + size + ' changed code lines');
  const hash = createHash('sha256');
  for (const f of [...code].sort((a, b) => (a.path < b.path ? -1 : 1))) hash.update(JSON.stringify([f.path, f.removed, f.added, f.other]) + '\n');
  const level = reasons.length ? 'high' : body.some((f) => !DOC(f.path)) ? 'medium' : 'low';
  return { level, reasons, hash: hash.digest('hex') };
}

function reviewText(base) {
  if (existsSync('plan/current/independent-review.md')) return readFileSync('plan/current/independent-review.md', 'utf8');
  const path = git(['diff', '--name-only', '--diff-filter=AM', base, 'HEAD', '--', 'plan/_archive']).split('\n').filter((p) => p.endsWith('/independent-review.md')).sort().at(-1);
  return path && existsSync(path) ? readFileSync(path, 'utf8') : null;
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...args] = process.argv.slice(2);
  const at = args.indexOf('--base');
  const ref = at < 0 ? 'origin/main' : args[at + 1];
  if (!['rate', 'gate'].includes(command) || !ref || ref.startsWith('-')) {
    process.stderr.write('risk-rate: usage: risk-rate.mjs rate | gate [--base origin/main]\n');
    process.exit(2);
  }
  const base = git(['merge-base', ref, 'HEAD']).trim();
  const files = parseDiff(git(['diff', '-U0', '--no-color', '--no-renames', '--no-ext-diff', '--no-textconv', base, 'HEAD']));
  const own = existsSync(OWN_PATHS) ? readFileSync(OWN_PATHS, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map(globToRegex) : [];
  const { level, reasons, hash } = rate(files, own);
  console.log('risk: ' + level);
  for (const r of reasons) console.log('reason: ' + r);
  console.log('diff: ' + hash);
  if (command === 'rate') process.exit(0);

  const fail = (message) => {
    console.log('gate: ' + message);
    process.exit(1);
  };
  const loose = git(['status', '--porcelain', '--untracked-files=all']).split('\n').map((l) => l.slice(3)).filter((p) => p && !RECORD.test(p));
  if (loose.length) fail('Commit the code first: ' + loose.slice(0, MAX_PATHS).join(', '));
  if (level !== 'high') {
    console.log('gate: passed, no independent review needed');
    process.exit(0);
  }
  const text = reviewText(base);
  if (!text) fail('a high-risk diff needs an independent review. See validate-independent-review.md');
  const field = (name) => new RegExp('^\\*\\*' + name + ':\\*\\*\\s*(.*)$', 'm').exec(text)?.[1].replace(/`/g, '').trim() ?? '';
  if (field('Diff') !== hash) fail('the code changed after the review. Ask the same reviewer to check the change');
  if (field('Verdict') !== 'clear') fail('the verdict of the review is "' + field('Verdict') + '", not "clear"');
  console.log('gate: passed, with a clear review of this diff');
}
