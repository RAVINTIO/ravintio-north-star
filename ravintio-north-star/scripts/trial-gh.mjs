#!/usr/bin/env node
// A local stand-in for the gh program, so a loop can run with no GitHub (0000122, ADR-0092).
// The live trial puts it first in PATH as "gh". It serves the calls that the pack makes, from a
// bare git repo and a state file. It contacts no network.
//
// LOCAL_GH_DIR is a folder that holds origin.git (the bare repo). The stand-in keeps state.json
// and calls.log there. LOCAL_GH_CI is the check command. It runs once per commit, in a fresh clone.
//   gh api repos/{owner}/{repo}/pulls --input {file}        creates a PR
//   gh api repos/{owner}/{repo}/pulls[/{n}]                 reads PRs
//   gh api repos/{owner}/{repo}/commits/{sha}[/check-runs]  runs the check once and reads it
//   gh api repos/{owner}/{repo}/actions/runs?head_sha={sha} reads the runs
//   gh pr merge {n} --squash --delete-branch, or the PUT form, squashes into main
// Any other call exits 1 and says so.

import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const DIR = process.env.LOCAL_GH_DIR ?? '';
const CI = process.env.LOCAL_GH_CI || 'node --test';
const ORIGIN = join(DIR, 'origin.git');
const STATE = join(DIR, 'state.json');
const args = process.argv.slice(2);

function fail(message) {
  process.stderr.write('local gh: ' + message + '\n');
  process.exit(1);
}
if (!DIR || !existsSync(ORIGIN)) fail('LOCAL_GH_DIR must hold origin.git');
const now = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
appendFileSync(join(DIR, 'calls.log'), JSON.stringify({ at: now(), args }) + '\n');

const load = () => (existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { pulls: [], checks: {} });
let state = load();
// Two calls can run at once. Each change reads the state again under a lock, and saves it.
const LOCK = join(DIR, 'state.lock');
let locked = false;
process.on('exit', () => { if (locked) rmSync(LOCK, { recursive: true, force: true }); });
function change(run) {
  const end = Date.now() + 60_000;
  while (!locked) {
    try {
      mkdirSync(LOCK);
      locked = true;
    } catch {
      if (Date.now() > end) fail('state.lock is held. Delete it if no other call runs');
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  state = load();
  const out = run();
  // A rename swaps the file in one step, so a read with no lock never sees half of it.
  writeFileSync(STATE + '.new', JSON.stringify(state, null, 2) + '\n');
  renameSync(STATE + '.new', STATE);
  rmSync(LOCK, { recursive: true, force: true });
  locked = false;
  return out;
}
function git(argv, cwd) {
  const r = spawnSync('git', argv, { cwd, encoding: 'utf8' });
  if (r.status !== 0) fail('git ' + argv.join(' ') + ': ' + r.stderr.trim());
  return r.stdout.trim();
}
const bare = (...argv) => git(['--git-dir', ORIGIN, ...argv]);
const exists = (ref) => spawnSync('git', ['--git-dir', ORIGIN, 'rev-parse', '-q', '--verify', ref + '^{commit}'], { encoding: 'utf8' }).status === 0;
function inClone(run) {
  const dir = mkdtempSync(join(tmpdir(), 'local-gh-'));
  try {
    git(['clone', '-q', ORIGIN, dir]);
    return run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
// The check of one commit. It runs once, as a CI run would.
function checksOf(sha) {
  if (!exists(sha)) fail('no commit ' + sha);
  if (!state.checks[sha]) {
    const started = now();
    const status = inClone((dir) => {
      git(['checkout', '-q', '--detach', sha], dir);
      return spawnSync('sh', ['-c', CI], { cwd: dir, encoding: 'utf8', env: { ...process.env, NODE_TEST_CONTEXT: undefined } }).status;
    });
    change(() => { state.checks[sha] ??= { started, completed: now(), conclusion: status === 0 ? 'success' : 'failure' }; });
  }
  return state.checks[sha];
}
// An open PR follows its branch.
function view(pull) {
  if (pull.state === 'open' && exists('refs/heads/' + pull.head.ref)) pull.head.sha = bare('rev-parse', 'refs/heads/' + pull.head.ref);
  return pull;
}
function merge(n) {
  const pull = state.pulls.find((p) => p.number === n);
  if (!pull) fail('no PR ' + n);
  if (pull.state !== 'open') fail('PR ' + n + ' is not open');
  view(pull);
  pull.checked_before_merge = state.checks[pull.head.sha]?.conclusion ?? 'none';
  pull.merge_commit_sha = inClone((dir) => {
    git(['checkout', '-q', 'main'], dir);
    git(['merge', '-q', '--squash', 'origin/' + pull.head.ref], dir);
    git(['-c', 'user.name=Trial', '-c', 'user.email=trial@example.com', 'commit', '-q', '-m', pull.title + ' (#' + n + ')', '-m', pull.body ?? ''], dir);
    git(['push', '-q', 'origin', 'main'], dir);
    return git(['rev-parse', 'HEAD'], dir);
  });
  bare('update-ref', '-d', 'refs/heads/' + pull.head.ref);
  Object.assign(pull, { state: 'closed', merged: true, merged_at: now() });
  pull.closed_at = pull.merged_at;
  return pull;
}

function print(value, jq) {
  const text = JSON.stringify(value);
  if (!jq) { process.stdout.write(text + '\n'); return; }
  const r = spawnSync('jq', ['-r', jq], { input: text, encoding: 'utf8' });
  if (r.error || r.status !== 0) fail('jq failed: ' + (r.stderr || r.error?.message));
  process.stdout.write(r.stdout);
}

if (args[0] === 'auth' && args[1] === 'status') process.exit(0);
if (args[0] === 'pr' && args[1] === 'merge') {
  if (!args.includes('--squash')) fail('only --squash merges');
  change(() => merge(Number(args[2])));
  process.exit(0);
}
if (args[0] !== 'api') fail('this stand-in does not serve "gh ' + args.join(' ') + '". Use gh api');

const flags = { fields: {} };
let path = '';
for (let i = 1; i < args.length; i += 1) {
  if (['-X', '--method'].includes(args[i])) flags.method = args[++i];
  else if (args[i] === '--input') flags.input = args[++i];
  else if (['--jq', '-q'].includes(args[i])) flags.jq = args[++i];
  else if (['-f', '-F', '--field', '--raw-field'].includes(args[i])) { const [k, ...v] = args[++i].split('='); flags.fields[k] = v.join('='); }
  else if (['-H', '--header'].includes(args[i])) i += 1;
  else if (!args[i].startsWith('-')) path = args[i];
}
const [route, query = ''] = path.replace(/^\//, '').split('?');
const params = Object.fromEntries(query.split('&').filter(Boolean).map((p) => p.split('=').map(decodeURIComponent)));
const parts = route.split('/');
if (parts[0] !== 'repos' || parts.length < 3) fail('no route ' + path);
const [kind, key, sub] = parts.slice(3);
const posts = flags.input || Object.keys(flags.fields).length;
const method = flags.method ?? (posts ? 'POST' : 'GET');
const served = method === 'GET' || (method === 'POST' && kind === 'pulls' && !key) || (method === 'PUT' && kind === 'pulls' && sub === 'merge');
if (!served) fail('this stand-in does not serve ' + method + ' ' + path);

if (!kind) {
  print({ full_name: parts[1] + '/' + parts[2], default_branch: 'main', private: true }, flags.jq);
} else if (kind === 'pulls' && !key && method === 'POST') {
  const body = flags.input ? JSON.parse(readFileSync(flags.input === '-' ? 0 : flags.input, 'utf8')) : flags.fields;
  const ref = String(body.head ?? '').split(':').at(-1);
  if (!exists('refs/heads/' + ref)) fail('no branch ' + ref + ' on origin');
  const pull = change(() => {
    if (state.pulls.some((p) => p.state === 'open' && p.head.ref === ref)) fail('a PR for ' + ref + ' is open');
    const number = state.pulls.length + 1;
    const made = { number, title: body.title ?? ref, body: body.body ?? '', state: 'open', merged: false, mergeable: true, html_url: 'https://github.com/' + parts[1] + '/' + parts[2] + '/pull/' + number, head: { ref, sha: '' }, base: { ref: 'main' }, created_at: now(), closed_at: null, merged_at: null };
    state.pulls.push(made);
    return view(made);
  });
  print(pull, flags.jq);
} else if (kind === 'pulls' && !key) {
  const head = (params.head ?? '').split(':').at(-1);
  print(state.pulls.map(view).filter((p) => (!head || p.head.ref === head) && ((params.state ?? 'open') === 'all' || p.state === (params.state ?? 'open'))), flags.jq);
} else if (kind === 'pulls' && sub === 'merge' && method === 'PUT') {
  if (flags.fields.merge_method !== 'squash') fail('only merge_method=squash');
  const p = change(() => merge(Number(key)));
  print({ merged: true, sha: p.merge_commit_sha }, flags.jq);
} else if (kind === 'pulls' && !sub) {
  const pull = state.pulls.find((p) => p.number === Number(key));
  if (!pull) fail('no PR ' + key);
  print(view(pull), flags.jq);
} else if (kind === 'commits' && sub === 'check-runs') {
  const sha = exists(key) ? bare('rev-parse', key) : key;
  const c = checksOf(sha);
  print({ total_count: 1, check_runs: [{ name: 'tests', status: 'completed', conclusion: c.conclusion, started_at: c.started, completed_at: c.completed }] }, flags.jq);
} else if (kind === 'commits' && key && !sub) {
  if (!exists(key)) fail('no commit ' + key);
  const sha = bare('rev-parse', key);
  print({ sha, commit: { message: bare('log', '-1', '--format=%B', sha) }, parents: bare('log', '-1', '--format=%P', sha).split(' ').filter(Boolean).map((s) => ({ sha: s })) }, flags.jq);
} else if (kind === 'actions' && key === 'runs' && !sub) {
  const sha = params.head_sha;
  if (!sha) { print({ total_count: 0, workflow_runs: [] }, flags.jq); process.exit(0); }
  const c = checksOf(sha);
  const pull = state.pulls.find((p) => p.head.sha === sha);
  const one = (id, event, at) => ({ id, name: 'CI', event, head_sha: sha, head_branch: pull?.head.ref ?? 'main', status: 'completed', conclusion: event === 'closed' ? 'success' : c.conclusion, created_at: at, run_started_at: at, updated_at: event === 'closed' ? at : c.completed });
  const runs = [one(1, pull ? 'pull_request' : 'push', c.started)];
  if (pull?.closed_at) runs.unshift({ ...one(2, 'pull_request', pull.closed_at), updated_at: pull.closed_at, conclusion: 'success' });
  print({ total_count: runs.length, workflow_runs: runs }, flags.jq);
} else {
  fail('no route ' + method + ' ' + path);
}
