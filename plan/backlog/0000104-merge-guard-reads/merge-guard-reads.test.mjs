// req-005-merge-guard-proposal: a read-only gh call passes the merge guard, a write does not.
//
// From ravintio-north-star/tests/, this file tests the pack hook. To test a
// scratch copy, set RAVINTIO_MERGE_GUARD to its path. The copy needs
// read-stdin.mjs beside it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HOOK = process.env.RAVINTIO_MERGE_GUARD
  ? resolve(process.env.RAVINTIO_MERGE_GUARD)
  : fileURLToPath(new URL("../hooks/enforcement/merge-guard.mjs", import.meta.url));

const run = (command) =>
  spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ tool_name: "Bash", tool_input: { command } }),
    encoding: "utf8",
  });

// A copy of the hook's tripwire. A command that misses the wire passes whatever
// the read rules say, so each case below must trip it.
const trips = (c) =>
  /\bpr\s+merge\b/.test(c) ||
  /pulls\/[^\s/]*\/merge/.test(c) ||
  (/\bgh\b/.test(c) && /\bapi\b/.test(c) && /merge/.test(c));

const READS = [
  // The two reads from backlog entry 0000104.
  "gh pr list --repo acme/open-api-versioning --state all --json number,title,mergedAt",
  "gh api repos/acme/app --jq .allow_squash_merge",
  // Quoting and outer blanks.
  "gh api repos/acme/app --jq '.allow_squash_merge'",
  'gh api repos/acme/app --jq ".allow_squash_merge"',
  "gh api repos/acme/app --jq '{squash: .allow_squash_merge, commit: (.allow_merge_commit | not)}'",
  "gh api repos/acme/app -q .allow_squash_merge",
  "gh api repos/acme/app --jq=.allow_squash_merge",
  "gh api repos/acme/app --template '{{.allow_squash_merge}}'",
  "  \tgh api repos/acme/app --jq .allow_squash_merge \t ",
  // Other GET forms.
  "gh api repos/acme/app/pulls/12/merge",
  "gh api /repos/acme/app/pulls/12/merge -i",
  "gh api --silent --include repos/acme/app/pulls/12/merge",
  "gh api --paginate --slurp 'repos/acme/app/pulls?state=closed&per_page=50' --jq '.[] | select(.merged_at != null) | .number'",
  "gh api repos/acme/app/contents/.github/workflows/merge.yml",
  "gh api repos/acme/app/compare/main...feat/merge-reads",
  // gh pr list, gh pr view, and gh run list.
  "gh pr list --search 'pr merge' -L 5",
  'gh pr list -R acme/api --search "merge in:title" --state=all --limit=20 --draft',
  "gh pr list -R acme/api -S merge -s merged -A octo -a octo -B main -H feat/x -l bug --app bot -d",
  "gh pr view 12 --repo acme/open-api --json state,mergedAt,mergeCommit --jq '.mergedAt'",
  "gh pr view 12 -R acme/api -c --template '{{.mergedAt}}' --json mergedAt",
  "gh pr view https://github.com/acme/api/pull/12 --comments --json mergedAt -q .mergedAt",
  "gh run list --repo acme/open-api --workflow merge.yml -L 5",
  "gh run list -R acme/api -w merge-queue --json status,conclusion",
  "gh run list -R acme/api -b feat/merge-reads -e pull_request -s completed -u octo -a -c abc123 --created '>2026-12-01'",
];

const M = "repos/acme/app/merges";
const P = "repos/acme/app/pulls/12/merge";
const READ = "gh api repos/acme/app --jq .allow_squash_merge";
const LIST = "gh pr list -R acme/api --search merge";

const BLOCKED = {
  "a method, field, or input flag": [
    "gh api " + P + " -X PUT",
    "gh api " + P + " -XPUT",
    "gh api " + P + " -X=PUT",
    "gh api " + P + " -iXPUT",
    "gh api -X GET " + P,
    "gh api " + P + " --method PUT",
    "gh api " + P + " --method=PUT",
    "gh api " + M + " -f base=main -f head=x",
    "gh api " + M + " -fbase=main",
    "gh api " + M + " -f=base=main",
    "gh api " + M + " -if base=main",
    "gh api " + M + " -F base=main",
    "gh api " + M + " -Fbase=main",
    "gh api " + M + " --field base=main",
    "gh api " + M + " --field=base=main",
    "gh api " + M + " --raw-field base=main",
    "gh api " + M + " --raw-field=base=main",
    "gh api " + M + " --input body.json",
    "gh api " + M + " --input=body.json",
  ],
  "a quoted or split flag": [
    "gh api " + P + " '-XPUT'",
    'gh api ' + P + ' "-X" PUT',
    "gh api " + P + " -''XPUT",
    "gh api " + P + " ''-XPUT",
    "gh api " + M + ' -"f" base=main',
    "gh api " + M + " '--field=base=main'",
    "gh api " + M + " --'input' body.json",
  ],
  "a flag outside the list": [
    "gh api " + P + " -H 'X-HTTP-Method-Override: PUT'",
    "gh api " + P + " --header 'X-HTTP-Method-Override: PUT'",
    "gh api " + P + " --hostname example.com",
    "gh api " + P + " --verbose",
    "gh api " + P + " --preview x",
    "gh api " + P + " --meth=PUT",
    "gh api " + P + " --inp body.json",
    "gh api " + P + " -ip",
    "gh api " + P + " -",
    "gh api -- " + P,
    "gh api " + P + " -q=.merged",
    "gh api " + P + " --jq -XPUT",
    "gh api " + P + " --template --method=PUT",
    "gh api " + P + " --jq",
  ],
  "an endpoint that is not one REST path": [
    "gh api graphql --jq .merge",
    "gh api /graphql --jq .merge",
    "gh api GraphQL --jq .merge",
    "gh api 'graphql?query=mutation{mergePullRequest}'",
    "gh api //graphql --jq .merge",
    "gh api ./graphql --jq .merge",
    "gh api repos/../graphql --jq .merge",
    "gh api 'gra%70hql' --jq .merge",
    "gh api https://api.github.com/graphql --jq .merge",
    "gh api https://example.com/merge",
    "gh api " + P + " " + M,
    "gh api --paginate --jq .merge",
    "gh api ''  --jq .merge",
  ],
  "another command": [
    "gh pr create -R acme/api --title merge",
    "gh pr edit 12 -R acme/api --title merge",
    "gh pr close 12 -R acme/api --comment merge",
    "gh pr comment 12 -R acme/api --body merge",
    "gh run rerun 12 -R acme/api-merge",
    "gh run view 12 -R acme/api-merge",
    "gh workflow run merge.yml -R acme/api",
    "gh repo view acme/api --json mergeCommitAllowed",
    "gh -R acme/api pr list --search merge",
    "/usr/bin/gh api repos/acme/app --jq .allow_squash_merge",
    "env gh api repos/acme/app --jq .allow_squash_merge",
    "xargs gh api repos/acme/app --jq .allow_squash_merge",
    "curl https://api.github.com/repos/acme/app/pulls/12/merge",
  ],
  "a browser or unknown read flag": [
    LIST + " --web",
    LIST + " -w",
    LIST + " --web=true",
    LIST + " -dw",
    "gh pr view 12 -R acme/api-merge -w",
    "gh pr view 12 -R acme/api-merge -cw",
    "gh pr view 12 -R acme/api-merge --web",
    "gh run list -R acme/api-merge --web",
    LIST + " -L5",
    LIST + " --unknown",
    LIST + " -- --web",
  ],
  "a chain, pipe, or redirect": [
    READ + " && gh api -XPUT " + P,
    READ + " || true",
    READ + "; true",
    READ + " | cat",
    READ + " |& cat",
    READ + " > out.txt",
    READ + " >> out.txt",
    READ + " 2>&1",
    READ + " < in.txt",
    READ + " &",
    READ + " & true",
    LIST + " && true",
    LIST + " | sh",
    READ + "\ntrue",
    READ + "\n",
    "\n" + READ,
    READ + "\rtrue",
    READ + "\r\n",
    "gh api repos/acme/app --jq '.allow_squash_merge\n'",
  ],
  "a substitution or expansion": [
    "gh api " + P + " $(echo -XPUT)",
    "gh api " + P + " \x60echo -XPUT\x60",
    "gh api " + P + " $FLAGS",
    "gh api " + P + " \x24{FLAGS}",
    "gh api " + P + " $'-XPUT'",
    'gh api ' + P + ' "$FLAGS"',
    'gh api ' + P + ' --jq "$(gh api -XPUT ' + P + ')"',
    'gh api ' + P + ' --jq "\x60true\x60"',
    'gh api ' + P + ' --jq ".merged != true"',
    'gh api ' + P + ' --jq "a\\"; true; \\"b"',
    "gh api " + P + " <(true)",
    "gh api " + P + " =(true)",
    "gh api " + P + " =true",
  ],
  "a glob, brace, backslash, or comment": [
    "gh api " + M + " {-f,base=main}",
    "gh api repos/{owner}/{repo}/pulls/12/merge",
    "gh api repos/acme/*/merges",
    "gh api repos/acme/app/merge?",
    "gh api repos/acme/app/merge[s]",
    "gh api ~/merge",
    "gh api " + P + " ^x",
    "gh api " + P + " \\-XPUT",
    "gh api " + P + " -\\XPUT",
    "gh api " + P + " \\",
    READ + " # note",
    READ + " #",
  ],
  "an assignment, an odd character, or an open quote": [
    "GH_HOST=example.com " + READ,
    "PAGER=sh " + LIST,
    "gh api " + P + "\x0b-XPUT",
    "gh api " + P + "\x0c-XPUT",
    "gh api " + P + "\x00",
    "gh api " + P + "\xa0-XPUT",
    "gh api repos/acme/app --jq '.allow_squash_merge",
    'gh api repos/acme/app --jq ".allow_squash_merge',
    "gh api repos/acme/app --jq '.allow_squash_merge'' ; true",
  ],
};

// The two merge shapes, and each form that merge-guard.test.mjs blocks.
const SHAPES = [
  "gh pr merge 12 --squash",
  "gh pr merge 12 --squash --delete-branch",
  "  gh pr merge 7 --squash  ",
  "gh api -X PUT repos/acme/app/pulls/12/merge -f merge_method=squash",
  "gh api -X PUT repos/acme-co/my.app_1/pulls/3/merge -f merge_method=squash",
];

BLOCKED["a form the existing test blocks"] = [
  "gh pr merge 12",
  "gh pr merge 12 --rebase",
  "gh pr merge 12 --merge",
  "gh pr merge 12 --squash --admin",
  "gh pr merge 12 --squash --auto",
  "gh pr merge --squash",
  "gh pr merge feat/x --squash",
  "gh pr merge 12 --squash && rm -rf .",
  "gh pr merge 12 --squash; echo done",
  "gh pr merge 12 --squash | cat",
  "gh pr merge 12 --squash > out.txt",
  "gh pr merge $(echo 12) --squash",
  "gh pr merge \x60echo 12\x60 --squash",
  "gh pr merge 12 --squash\ngh pr merge 13 --merge",
  "echo x && gh pr merge 12 --squash",
  "gh api -X PUT repos/acme/app/pulls/12/merge",
  "gh api -X PUT repos/acme/app/pulls/12/merge -f merge_method=merge",
  "gh api -X PUT repos/acme/app/pulls/12/merge -f merge_method=rebase",
  "gh api -X PUT repos/acme/app/pulls/12/merge -f merge_method=squash -f sha=abc",
  "gh api -X POST repos/acme/app/merges -f base=main -f head=x",
  "gh api -X PUT repos/../x/pulls/1/merge -f merge_method=squash",
  "gh api -X PUT repos/acme/../pulls/1/merge -f merge_method=squash",
  "gh api --method PUT repos/acme/app/pulls/12/merge -f merge_method=squash",
  "curl -X PUT https://api.github.com/repos/acme/app/pulls/12/merge",
];

for (const command of READS) {
  test("req-005-merge-guard-proposal: allows the read " + JSON.stringify(command), () => {
    assert.ok(trips(command), "the case misses the tripwire");
    const r = run(command);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });
}

for (const command of SHAPES) {
  test("req-005-merge-guard-proposal: keeps the merge shape " + JSON.stringify(command), () => {
    const r = run(command);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });
}

for (const [why, commands] of Object.entries(BLOCKED)) {
  for (const command of commands) {
    test("req-005-merge-guard-proposal: blocks " + why + " " + JSON.stringify(command), () => {
      assert.ok(trips(command), "the case misses the tripwire");
      const r = run(command);
      assert.equal(r.status, 2, "expected a block for " + JSON.stringify(command));
      assert.match(r.stdout, /merge-guard/);
    });
  }
}

// Backlog 0000109: the shell joins these words, so gh receives a merge call. The raw
// text misses the first tripwire, and the second one must catch it.
const SPLIT = [
  'gh pr "merge" 12 --merge --admin',
  "gh pr mer''ge 12 --merge",
  "gh pr -R acme/app merge 12 --merge",
  "gh api -XPUT repos/acme/app/pulls/12/mer''ge",
  "gh api -XPOST repos/acme/app/mer''ges -f base=main -f head=x",
  "gh p'r' merge 12 --merge",
  "g''h a\"p\"i -XPOST repos/acme/app/mer\\ges -f base=main",
  "gh pr mer\\ge 12",
  "gh pr mer\\\nge 12",
  "gh pr \\\n  merge 12 --rebase",
  "gh pr $'merge' 12",
  "gh pr --repo acme/app merge 12 --squash",
  "gh pr --repo=acme/app merge 12 --admin",
  "gh pr -R=acme/app 'merge' 12",
  "gh pr -R 'acme/app' --foo mer\"ge\" 12",
  "gh pr -R pr merge 12",
  "true; gh pr -R acme/app merge 12;",
  "(gh pr -R acme/app merge)",
  "gh pr 'merge' 12 --squash",
];
for (const command of SPLIT) {
  test("req-001-merge-guard-proposal: blocks the split call " + JSON.stringify(command), () => {
    const r = run(command);
    assert.equal(r.status, 2, "expected a block for " + JSON.stringify(command));
    assert.match(r.stdout, /merge-guard/);
  });
}

// Harmless commands near the wider tripwire. Each passes.
const NEAR = [
  "gh pr list --search merge",
  "gh pr list --search merge | head",
  "gh pr view 12 --json mergedAt | cat",
  "gh pr checks 12 && git merge origin/main",
  "gh pr -R acme/app view 12 --json mergeable",
  "git log --grep='pr' -- merge.md",
  "npm run pr -- --dry && git merge x",
  "gh api repos/acme/app/pulls/12/mer''ge",
];
for (const command of NEAR) {
  test("req-001-merge-guard-proposal: passes " + JSON.stringify(command), () => {
    const r = run(command);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });
}

test("req-001-merge-guard-proposal: scans a long flag list in under 1 s", () => {
  for (const command of ["gh pr " + "-x ".repeat(20000), "pr -x ".repeat(10000), "'\\".repeat(30000)]) {
    const start = process.hrtime.bigint();
    assert.equal(run(command).status, 0);
    assert.ok(Number(process.hrtime.bigint() - start) / 1e6 < 1000);
  }
});

test("req-005-merge-guard-proposal: decides a long command in under 1 s", () => {
  const command = "gh api repos/acme/app/merges " + "'' ".repeat(20000) + "|";
  const start = process.hrtime.bigint();
  const r = run(command);
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  assert.equal(r.status, 2);
  assert.ok(ms < 1000, "took " + ms + " ms");
});
