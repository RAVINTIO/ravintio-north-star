#!/usr/bin/env node
// Checks that CI has a job for the product, and not only for this pack (0000123, ADR-0093).
//
// Usage: node product-ci.mjs
//   run-archive.mjs runs it from the repo root. The workflow that setup installs, ravintio.yml,
//   runs the suite of the pack. With no other job, a green check says nothing about the product.
//
// Exit 1 = src/ holds product files, and no CI config has a step of its own. Exit 0 = a job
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

const lines = (path) => (existsSync(path) ? readFileSync(path, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : []);
// A step that runs a command, or a job that calls another workflow.
const isStep = (l) => /^(?:- )?run:\s*\S/.test(l) || /^(?:- )?uses:\s*\S*\.github\/workflows\//.test(l);
const template = new Set(lines(join(dirname(fileURLToPath(import.meta.url)), '../hooks', OWN)));
const flows = existsSync(FLOWS) ? readdirSync(FLOWS).filter((f) => /\.ya?ml$/.test(f)) : [];
// A repo can add its job to ravintio.yml too, so only the lines that the pack wrote are left out.
const found = flows.find((f) => lines(join(FLOWS, f)).some((l) => isStep(l) && !(f === OWN && template.has(l)))) ?? OTHER_HOSTS.find((f) => existsSync(f));
if (found) {
  console.log('product-ci: ' + found + ' has a job');
  process.exit(0);
}
console.log('product-ci: src/ holds product files, and CI runs the pack suite only. Add a workflow in ' + FLOWS + '/ that runs the product tests, in this bundle');
process.exit(1);
