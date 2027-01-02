#!/usr/bin/env node
/**
 * PreToolUse hook (matcher: Bash): merge guard (ADR-0007).
 *
 * Fail-closed design. A raw-text tripwire runs on the whole command, before
 * any parsing and whatever the length. It trips on:
 *   - `pr` then whitespace then `merge`, as words, anywhere
 *   - a GitHub API merge path (`pulls/<n>/merge`)
 *   - `gh` and `api` and `merge` in one command
 * A command that trips the wire passes only when the whole command, with
 * outer spaces and tabs trimmed, matches one of two exact squash-merge shapes:
 *   - gh pr merge <n> --squash [--delete-branch]
 *   - gh api -X PUT repos/<owner>/<repo>/pulls/<n>/merge -f merge_method=squash
 * The shapes admit no chaining, pipe, redirect, substitution, or newline.
 *
 * The shell joins quoted parts of a word, so the wire runs again on the text
 * with quotes and backslashes removed. It also trips when flags alone, with
 * their values, stand between `pr` and `merge`. A word that comes from a
 * variable, a substitution, or an escape code stays unseen.
 *
 * A tripped command also passes when the whole command, trimmed the same way,
 * is one read-only call:
 *   - gh pr list, gh pr view, or gh run list, with the flags in READ_FLAGS
 *   - gh api with one REST path and the API flags, so gh sends a GET
 * A word is built from safe unquoted characters, single-quoted text, or
 * double-quoted text with no $, backtick, backslash, or !. Any other character
 * blocks the command, as do newlines and other control characters. That covers
 * chains, pipes, redirects, substitutions, globs, braces, and comments.
 * Every word that starts with a hyphen must be a listed flag, spelled in full.
 * So no method, field, input, header, or browser flag passes, in any spelling.
 * The graphql endpoint never passes, because a query can change data.
 * The hook does not see gh aliases, shell aliases, or another gh on the PATH.
 *
 * Every other command that trips the wire is blocked.
 * Commands that do not trip the wire pass.
 *
 * The hook never runs, evaluates, or shells out the command text.
 * Out of scope: `git push` to main. Branch protection covers it.
 *
 * Exit codes: 0 = pass, 2 = block (message on stdout).
 * Malformed stdin and non-Bash tools exit 0, because no command text exists.
 */
import { readStdin } from "./read-stdin.mjs";

const PR_merge_RE = /\bpr\s+merge\b/;
const API_PATH_RE = /pulls\/[^\s/]*\/merge/;
const GH_RE = /\bgh\b/;
const API_RE = /\bapi\b/;
const merge_RE = /merge/;

// Owner and repo names: letters, digits, dot, underscore, and hyphen only.
// A name of only dots would make a relative path, so it never matches.
const NAME = "(?!\\.{1,2}/)[A-Za-z0-9._-]+";
const PR_NUMBER = "[1-9][0-9]*";
const ALLOWED_SHAPES = [
  new RegExp(`^gh pr merge ${PR_NUMBER} --squash( --delete-branch)?$`),
  new RegExp(
    `^gh api -X PUT repos/${NAME}/${NAME}/pulls/${PR_NUMBER}/merge -f merge_method=squash$`,
  ),
];

const flagSet = (names) => new Set(names.split(" "));
const READ_FLAGS = new Map([
  ["pr list", flagSet("-a --assignee -A --author --app -B --base -d --draft -H --head -q --jq --json -l --label -L --limit -R --repo -S --search -s --state -t --template")],
  ["pr view", flagSet("-c --comments -q --jq --json -R --repo -t --template")],
  ["run list", flagSet("-a --all -b --branch -c --commit --created -e --event -q --jq --json -L --limit -R --repo -s --status -t --template -u --user -w --workflow")],
]);
// gh api has two kinds of flag. A value flag takes the next word.
const API_VALUE_FLAGS = flagSet("-q --jq -t --template");
const API_BARE_FLAGS = flagSet("-i --include --paginate --slurp --silent");

// One gap or one piece of a word. The sticky flag stops at any other character.
const PIECE = /([ \t]+)|'([^']*)'|"([^"$`\\!]*)"|([A-Za-z0-9_.,:\/@=+-]+)/y;
const CONTROL_RE = /[\x00-\x08\x0a-\x1f\x7f]/;
// A path with no scheme and no percent sign. A query string may follow it.
const REST_PATH_RE = /^\/?[A-Za-z0-9_-][A-Za-z0-9_.-]*(\/[A-Za-z0-9_.:-]+)*(\?.*)?$/;
const GRAPHQL_RE = /^\/?graphql([/?]|$)/i;
const DOT_SEGMENT_RE = /\/\.{1,2}(\/|\?|$)/;

function block(reason) {
  const message =
    "[RAVINTIO] merge-guard: Merge blocked. " + reason +
    " Next step: run `gh pr merge {n} --squash [--delete-branch]` or" +
    " `gh api -X PUT repos/{owner}/{repo}/pulls/{n}/merge -f merge_method=squash`" +
    " as a command on its own, after a clean P3 and green CI." +
    " To write a file that names a merge command, use the Write tool." +
    " To raise a PR, write the request file with the Write tool, then run" +
    " `gh api repos/{owner}/{repo}/pulls --input {file}` on its own." +
    " To search text, use the Grep tool, or a read whose text names no merge command." +
    " Run each read on its own, apart from any log write." +
    " See ravintio-north-star/standards/hook-enforcement.md.\n";
  // Claude Code shows the agent stderr on exit 2. Stdout keeps the tests' view.
  process.stderr.write(message);
  process.stdout.write(message);
  process.exit(2);
}

// The text with each word joined as the shell joins it.
function joined(command) {
  return command.replace(/\\\r?\n/g, "").replace(/\$(?=['"])|['"\\]/g, "");
}

// True if only flags, each with at most one value, stand between pr and merge.
function flagsThenMerge(text) {
  let state = "";
  for (const word of text.split(/\s+/)) {
    if (state && /^merge($|[^\w.\/-])/.test(word)) return true;
    if (state && word.startsWith("-")) state = "flag";
    else if (state === "flag") state = "pr";
    else state = word === "pr" ? "pr" : "";
  }
  return false;
}

function trips(command) {
  const text = joined(command);
  return tripsText(command) || tripsText(text) || flagsThenMerge(text);
}

function tripsText(command) {
  return (
    PR_merge_RE.test(command) ||
    API_PATH_RE.test(command) ||
    (GH_RE.test(command) && API_RE.test(command) && merge_RE.test(command))
  );
}

// Returns the words that the shell passes to the program, or null if the
// command holds anything that the rules above do not allow.
function words(command) {
  if (CONTROL_RE.test(command)) return null;
  const list = [];
  let word = null;
  let end = 0;
  PIECE.lastIndex = 0;
  while (end < command.length) {
    const piece = PIECE.exec(command);
    if (!piece) return null;
    end = PIECE.lastIndex;
    const [, gap, single, double, bare] = piece;
    if (gap !== undefined) {
      if (word !== null) list.push(word);
      word = null;
      continue;
    }
    // zsh reads a leading = as a path lookup.
    if (word === null && bare?.startsWith("=")) return null;
    word = (word ?? "") + (single ?? double ?? bare);
  }
  if (word !== null) list.push(word);
  return list;
}

// The flag that a word names, or null. Only a long flag may use `=`.
function flagName(word) {
  if (!word.includes("=")) return word;
  return word.startsWith("--") ? word.slice(0, word.indexOf("=")) : null;
}

function isRestPath(path) {
  return REST_PATH_RE.test(path) && !GRAPHQL_RE.test(path) && !DOT_SEGMENT_RE.test(path);
}

// The words after `gh api`: listed flags, their values, and exactly one path.
function isApiGet(args) {
  const paths = [];
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith("-")) {
      paths.push(args[i]);
      continue;
    }
    const flag = flagName(args[i]);
    if (API_BARE_FLAGS.has(flag)) continue;
    if (!API_VALUE_FLAGS.has(flag)) return false;
    if (flag !== args[i]) continue; // The value follows the = sign.
    const value = args[++i];
    if (value === undefined || value.startsWith("-")) return false;
  }
  return paths.length === 1 && isRestPath(paths[0]);
}

// True if the command is one read-only gh call.
function isReadCall(command) {
  const [program, group, ...args] = words(command) ?? [];
  if (program !== "gh") return false;
  if (group === "api") return isApiGet(args);
  const [verb, ...rest] = args;
  const known = READ_FLAGS.get(`${group} ${verb}`);
  return known !== undefined && rest.every((w) => !w.startsWith("-") || known.has(flagName(w)));
}

function allowed(command) {
  const trimmed = command.replace(/^[ \t]+|[ \t]+$/g, "");
  return ALLOWED_SHAPES.some((re) => re.test(trimmed)) || isReadCall(trimmed);
}

let command = "";
try {
  const input = JSON.parse(await readStdin());
  const tool = input?.tool_name;
  if (tool && tool !== "Bash") process.exit(0);
  command = String(input?.tool_input?.command ?? "");
} catch {
  process.exit(0);
}

if (!trips(command)) process.exit(0);
if (allowed(command)) process.exit(0);
block("The command is not an allowed squash-merge shape or a plain read-only gh call.");
