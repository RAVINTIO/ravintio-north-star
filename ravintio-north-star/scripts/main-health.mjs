#!/usr/bin/env node
// Checks main after a merge, against the commit before it (0000120, ADR-0090).
//
// Usage: node main-health.mjs <merge-sha> --repo <owner/repo> [--base <sha>]
//     [--timeout-min N] [--interval-s N]
//   <merge-sha> is the squash commit on main, the merge_commit_sha of the PR.
//   The script waits until each check run of that commit ends. A failed check that did not
//   fail on the parent commit is a break. One that failed on the parent too is inherited.
//   --base names another commit to compare with. After a revert, name the last healthy one,
//   because the parent of a revert is the broken merge.
//   The script also waits for the workflow runs, because a later job registers late.
//
// Exit 0 = healthy, or inherited failures only. Exit 1 = the merge broke main. Exit 3 = no check
// run ended in time (default 10 minutes). Exit 2 = a bad call or a failed read.
// The script only reads. RAVINTIO_GH names another gh program, for tests.

import { execFileSync } from 'node:child_process';

function refuse(message) {
  process.stderr.write('main-health: ' + message + '\n');
  process.exit(2);
}
const [sha, ...args] = process.argv.slice(2);
const opts = { '--repo': '', '--base': '', '--timeout-min': '10', '--interval-s': '6' };
for (let i = 0; i < args.length; i += 2) {
  if (!(args[i] in opts) || args[i + 1] === undefined) refuse('unknown argument ' + args[i]);
  opts[args[i]] = args[i + 1];
}
const repo = opts['--repo'];
if (opts['--base'] && !/^[0-9a-f]{40}$/.test(opts['--base'])) refuse('--base must be 40 hex characters');
const minutes = Number(opts['--timeout-min']);
const interval = Number(opts['--interval-s']);
if (!/^[0-9a-f]{40}$/.test(sha ?? '')) refuse('the sha must be 40 hex characters');
if (!/^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/.test(repo) || repo.includes('..')) refuse('--repo must be owner/repo');
if (!(minutes >= 0) || !(interval >= 0)) refuse('--timeout-min and --interval-s must be 0 or more');

function api(path) {
  try {
    return JSON.parse(execFileSync(process.env.RAVINTIO_GH || 'gh', ['api', path], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  } catch {
    return refuse('the read of ' + path + ' failed');
  }
}
const runsOf = (commit) => api('repos/' + repo + '/commits/' + commit + '/check-runs?per_page=100').check_runs ?? [];
const flowsEnded = () => (api('repos/' + repo + '/actions/runs?head_sha=' + sha + '&per_page=100').workflow_runs ?? []).every((r) => r.status === 'completed');
const PASS = ['success', 'skipped', 'neutral'];
const failedIn = (runs) => [...new Set(runs.filter((r) => r.status === 'completed' && !PASS.includes(r.conclusion)).map((r) => r.name))];

const deadline = Date.now() + minutes * 60_000;
// The flows come first: when they ended, the check runs read after them are complete.
let ended = flowsEnded();
let runs = runsOf(sha);
while (!ended || !runs.length || runs.some((r) => r.status !== 'completed')) {
  if (Date.now() >= deadline) {
    process.stderr.write('main-health: ' + (runs.length ? 'the checks did not end' : 'no check run started') + ' within ' + minutes + ' minutes. Run the suite in a clean clone of origin/main\n');
    process.exit(3);
  }
  if (interval > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, interval * 1000);
  ended = flowsEnded();
  runs = runsOf(sha);
}
const failed = failedIn(runs);
if (!failed.length) {
  console.log('healthy: ' + runs.length + ' checks on ' + sha.slice(0, 7));
  process.exit(0);
}
const parent = opts['--base'] || api('repos/' + repo + '/commits/' + sha).parents?.[0]?.sha;
const before = parent ? failedIn(runsOf(parent)) : [];
const broken = failed.filter((name) => !before.includes(name));
for (const name of failed) console.log((broken.includes(name) ? 'broken: ' : 'inherited: ') + name);
if (!broken.length) process.exit(0);
console.log('Next: follow references/north-star-recovery.md of the ravintio-north-star skill');
process.exit(1);
