#!/usr/bin/env node
// Checks that CI has a job for the product, and not only for this pack (0000123, ADR-0093).
//
// Usage: node product-ci.mjs
//   run-archive.mjs runs it from the repo root. The workflow that setup installs, ravintio.yml,
//   runs the suite of the pack. With no other job, a green check says nothing about the product.
//
// Exit 1 = src/ holds product files, and no CI config has a job of its own that a PR starts. Exit 0 = a job
// exists, or there is no product file. Exit 2 = not a git repo. It can't tell what a job tests.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FLOWS = '.github/workflows';
const OWN = 'ravintio.yml';
const OTHER_HOSTS = ['.gitlab-ci.yml', '.circleci/config.yml', 'azure-pipelines.yml', 'Jenkinsfile'];

const listed = spawnSync('git', ['ls-files', '-z', '--', 'src'], { encoding: 'utf8' });
if (listed.status !== 0) {
  process.stderr.write('product-ci: not a git repo\n');
  process.exit(2);
}
const product = listed.stdout.split('\0').filter((f) => f && !/\.md$|^src\/ravintio-north-star\/|^src\/[^/]+\/(?:component\.yml$|docs\/)/.test(f));
if (!product.length) {
  console.log('product-ci: no product file');
  process.exit(0);
}

const lines = (path) => (existsSync(path) ? readFileSync(path, 'utf8').split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#')) : []);

// The first line of each command, and each call of another workflow. A "run: |" stands on its own
// line, so the command is the line after it.
function stepsOf(all) {
  const out = [];
  for (const [i, raw] of all.entries()) {
    const l = raw.trim();
    const run = /^(?:- )?run:\s*(.*)$/.exec(l);
    if (run) out.push(/^[|>][-+\d]*(?:\s+#.*)?$/.test(run[1]) ? (all[i + 1] ?? '').trim() : run[1]);
    else if (/^uses:\s*\S*\.github\/workflows\//.test(l)) out.push(l);
  }
  return out.filter(Boolean);
}

// True when a PR starts the workflow. A push with a filter can leave the feature branch out.
function onPull(all) {
  const at = all.findIndex((l) => /^["']?on["']?:/.test(l));
  if (at < 0) return false;
  const end = all.findIndex((l, i) => i > at && /^\S/.test(l) && !/^- /.test(l));
  const part = [all[at].replace(/^["']?on["']?:/, ' '), ...all.slice(at + 1, end < 0 ? undefined : end)].join('\n');
  if (/(?:^|[\s[,{-])pull_request\b(?!_)/.test(part)) return true;
  return /(?:^|[\s[,{-])push\b/.test(part) && !/\b(?:branches|tags|paths)(?:-ignore)?:/.test(part);
}

const template = new Set(stepsOf(lines(join(dirname(fileURLToPath(import.meta.url)), '../hooks', OWN))));
const flows = existsSync(FLOWS) ? readdirSync(FLOWS).filter((f) => /\.ya?ml$/.test(f)) : [];
// A repo can add its job to ravintio.yml too, so only the steps that the pack wrote do not count.
const found = flows.find((f) => {
  const all = lines(join(FLOWS, f));
  return onPull(all) && stepsOf(all).some((s) => !(f === OWN && template.has(s)));
}) ?? OTHER_HOSTS.find((f) => existsSync(f));
if (found) {
  console.log('product-ci: ' + found + ' has a job');
  process.exit(0);
}
console.log('product-ci: src/ holds product files, and CI runs the pack suite only. Add a workflow in ' + FLOWS + '/ that runs the product tests on pull_request, in this bundle');
process.exit(1);
