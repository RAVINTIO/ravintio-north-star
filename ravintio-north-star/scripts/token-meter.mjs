#!/usr/bin/env node
// Reports a run's input tokens per build-log phase (0000043 ADR-0036).
//
// Usage: node token-meter.mjs <build-log> [--transcripts <dir>] [--until <time|now>] [--sources] [--json]
//
// The script reads the Pipeline start and each phase Start and End from the build log.
// An End of "pending" reads as now. The run window runs from the Pipeline start to the
// latest End. --until moves the window end to that time (ADR-0056), and --until now to the clock. It reads every *.jsonl
// file in the transcript folder and in each {session}/subagents/ folder. It counts each
// assistant response once by message id and skips responses outside the window. A response
// inside the window but outside every phase block counts under "between phases". A response
// after the latest End counts under "post-merge". A record with the model "<synthetic>" is
// no response, so the script skips it (ADR-0075).
//
// Without --transcripts, the default folder is ~/.claude/projects/{slug}. The slug is the
// working directory with each "/" and "." replaced by "-".
// The output holds names and counts only and never holds message text.
//
// --sources adds a second table that ranks what fills the context (0000112, ADR-0083). With
// --json it adds a "sources" list, which holds every source. The table holds the top 15.
// A source's carried tokens are its characters / 4, times the later responses in the same file
// that read it. Only responses inside the window count, and each message id counts once.
// A compact boundary or a compact summary ends the carry of all earlier text in that file.
// Text between a boundary and its summary is attached again, so the summary does not end it.
// A new prompt snapshot replaces the one before it.
// The size is the text values of a block, not its JSON.
//
// The api-request-blob records of real transcripts show which attachments reach the model:
// - credential_org, thinking_drop, and hook_system_message never do, so the script skips them.
// - hook_success enters with its content only, never with its stdout.
// - auto_mode, command_permissions, and any type not listed in ATTACHMENT_TEXT are uncertain.
//   The script counts each text value they hold, so their size is a guess.
// The estimate leaves out images, thinking, the text that the harness wraps around an
// attachment, and messages that a compaction keeps word for word.
//
// It refuses with exit 2, one stderr line, and empty stdout when it cannot read the
// build log or the folder, when --transcripts has no value, or when the log has no
// readable Pipeline start.

import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const USAGE = 'usage: token-meter.mjs <build-log> [--transcripts <dir>] [--until <time|now>] [--sources] [--json]';

function refuse(message) {
  process.stderr.write(`token-meter: ${message}\n`);
  process.exit(2);
}

function parseArgs(args) {
  const log = args[0];
  if (!log || log.startsWith('--')) refuse(USAGE);
  const flag = args.indexOf('--transcripts');
  let folder = join(homedir(), '.claude', 'projects', process.cwd().replace(/[/.]/g, '-'));
  if (flag > 0) {
    folder = args[flag + 1];
    if (!folder || folder.startsWith('--')) refuse('--transcripts needs a folder');
  }
  let until;
  const untilFlag = args.indexOf('--until');
  if (untilFlag > 0) {
    const value = args[untilFlag + 1];
    if (!value || value.startsWith('--')) refuse('--until needs a time');
    // now reads the clock, so no one types a time (0000084, ADR-0070).
    until = value === 'now' ? Date.now() : Date.parse(value);
    if (Number.isNaN(until)) refuse('--until is not a time');
  }
  return { log, folder, json: args.includes('--json'), sources: args.includes('--sources'), until };
}

function readText(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (err) {
    return refuse(`cannot read ${path}: ${err.code || err.message}`);
  }
}

const field = (text, label) => new RegExp(`\\| ${label} \\| \`([^\`]+)\` \\|`).exec(text)?.[1];

function parsePipelineStart(text) {
  const value = field(text, 'Pipeline start');
  const start = value === undefined ? NaN : Date.parse(value);
  if (Number.isNaN(start)) refuse('the log has no readable Pipeline start');
  return start;
}

function parsePhases(text, now) {
  const phases = [];
  for (const block of text.split(/^(?=### P\d+:)/m).filter((b) => /^### P\d+:/.test(b))) {
    const name = /^### (P\d+):/.exec(block)[1];
    const start = field(block, 'Start');
    const end = field(block, 'End');
    if (start === undefined || end === undefined) continue;
    const from = Date.parse(start);
    const to = end === 'pending' ? now : Date.parse(end);
    if (Number.isNaN(from) || Number.isNaN(to)) continue;
    phases.push({ phase: name, from, to });
  }
  return phases;
}

function listTranscripts(folder) {
  const files = [];
  try {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith('.jsonl')) files.push(join(folder, entry.name));
      if (entry.isDirectory()) files.push(...listSubagentTranscripts(join(folder, entry.name, 'subagents')));
    }
  } catch (err) {
    refuse(`cannot read ${folder}: ${err.code || err.message}`);
  }
  return files;
}

function listSubagentTranscripts(dir) {
  try {
    return readdirSync(dir).filter((name) => name.endsWith('.jsonl')).map((name) => join(dir, name));
  } catch {
    // A session folder with no subagents folder has nothing to add.
    return [];
  }
}

function* transcriptRecords(files) {
  for (const file of files) {
    let content;
    try {
      content = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    for (const line of content.split('\n')) {
      try {
        yield JSON.parse(line);
      } catch {
        // A line that is not JSON is skipped.
      }
    }
  }
}

const zero = () => ({ uncached: 0, cacheRead: 0, cacheWrite: 0, total: 0, responses: 0 });

function tally(files, phases, pipelineStart, windowEnd, latestEnd) {
  const rows = phases.map((p) => ({ phase: p.phase, ...zero() }));
  const between = { phase: 'between phases', ...zero() };
  const postMerge = { phase: 'post-merge', ...zero() };
  const seen = new Set();
  for (const entry of transcriptRecords(files)) {
    const usage = entry?.type === 'assistant' ? entry.message?.usage : undefined;
    const id = entry?.message?.id;
    if (!usage || !id || seen.has(id)) continue;
    // The harness writes a zero-token record per tool call inside a script (0000098, ADR-0075).
    if (entry.message.model === '<synthetic>') continue;
    const at = Date.parse(entry.timestamp);
    if (Number.isNaN(at) || at < pipelineStart || at > windowEnd) continue;
    seen.add(id);
    const index = phases.findIndex((p) => at >= p.from && at < p.to);
    let row = between;
    if (index >= 0) row = rows[index];
    else if (at > latestEnd) row = postMerge;
    row.uncached += usage.input_tokens || 0;
    row.cacheRead += usage.cache_read_input_tokens || 0;
    row.cacheWrite += usage.cache_creation_input_tokens || 0;
    row.responses += 1;
  }
  if (between.responses > 0) rows.push(between);
  if (postMerge.responses > 0) rows.push(postMerge);
  const total = zero();
  for (const row of rows) {
    row.total = row.uncached + row.cacheRead + row.cacheWrite;
    for (const key of Object.keys(total)) total[key] += row[key];
  }
  return { rows, total };
}

function renderTable({ rows, total }) {
  const cells = (label, r) => `| ${label} | ${r.uncached} | ${r.cacheRead} | ${r.cacheWrite} | ${r.total} | ${r.responses} |`;
  return [
    '| Phase | Uncached | Cache read | Cache write | Total | Responses |',
    '|-------|----------|------------|-------------|-------|-----------|',
    ...rows.map((r) => cells(r.phase, r)),
    cells('Total', total),
  ].join('\n');
}

const TOP_SOURCES = 15;

// The fields of each attachment type that the model reads. A type not listed counts every text value.
const ATTACHMENT_TEXT = {
  agent_listing_delta: (a) => a.addedLines,
  auto_mode_rules: (a) => a.text,
  compact_file_reference: (a) => a.displayPath,
  date: (a) => a.date,
  edited_text_file: (a) => [a.filename, a.snippet],
  environment: (a) => a.snapshot,
  hook_additional_context: (a) => a.content,
  hook_blocking_error: (a) => a.blockingError,
  hook_success: (a) => a.content,
  instructions: (a) => a.files?.map((f) => [f.path, f.content]),
  invoked_skills: (a) => a.skills,
  mcp_instructions_delta: (a) => a.addedBlocks,
  model: (a) => a.text,
  output_style: (a) => a.style,
  output_style_instructions: (a) => a.style?.prompt,
  poll_events: (a) => a.envelopes,
  prompt_snapshot: (a) => [a.systemPrompt, a.tools?.map((tool) => tool.schema ?? tool)],
  queued_command: (a) => a.prompt,
  remote_session_change: (a) => [a.url, a.commit, a.pr],
  repl_mcp_needs_auth: (a) => a.servers,
  repl_mcp_servers: (a) => a.content,
  session_context: (a) => a.context,
  silent_turn_reminder: (a) => a.text,
  skill_listing: (a) => a.content,
  task_status: (a) => [a.taskId, a.description, a.status],
};
const UNREAD_ATTACHMENTS = new Set(['credential_org', 'thinking_drop', 'hook_system_message']);

const safeName = (name) => String(name ?? 'unknown').replace(/[^A-Za-z0-9 _:.-]/g, '_').slice(0, 60);

// The characters of every text value inside a block, with no keys and no JSON marks.
function textSize(value) {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'object') return Object.values(value).reduce((sum, v) => sum + textSize(v), 0);
  return String(value).length;
}

const blocksOf = (content) => (typeof content === 'string' ? [{ type: 'text', text: content }] : Array.isArray(content) ? content : []);
const plainText = (content) => blocksOf(content).filter((b) => b?.type === 'text').map((b) => b.text ?? '').join('');

function attachmentItem(attachment) {
  const type = attachment?.type;
  if (!type || UNREAD_ATTACHMENTS.has(type)) return [];
  const { type: _type, ...rest } = attachment;
  const read = Object.hasOwn(ATTACHMENT_TEXT, type) ? ATTACHMENT_TEXT[type](attachment) : rest;
  const hook = String(type).startsWith('hook_') && attachment.hookName ? ` ${safeName(attachment.hookName)}` : '';
  return [{ source: `attachment: ${safeName(type)}${hook}`, size: textSize(read), snapshot: type === 'prompt_snapshot' }];
}

// Lists each text that one record adds to the context. calls maps a tool_use id to its tool name.
function contextItems(entry, calls) {
  const { type, message } = entry;
  if (type === 'attachment') return attachmentItem(entry.attachment);
  // A local command is the one system record that reaches the model.
  if (type === 'system' && entry.subtype === 'local_command') return [{ source: 'system: local_command', size: textSize(entry.content) }];
  if (type === 'assistant') {
    return blocksOf(message?.content).flatMap((block) => {
      if (block?.type === 'text') return [{ source: 'reply text', size: textSize(block.text), key: `${message.id} ${block.text}` }];
      if (block?.type === 'tool_use') return [{ source: `call: ${calls.get(block.id)?.name}`, size: textSize(block.input), key: block.id }];
      return [];
    });
  }
  if (type !== 'user') return [];
  if (entry.isCompactSummary) return [{ source: 'compact summary', size: plainText(message?.content).length }];
  // The text of a loaded skill arrives in a user record that points at the Skill call.
  const loader = calls.get(entry.sourceToolUseID);
  const source = loader?.name.startsWith('Skill ') ? `result: ${loader.name}` : 'user text';
  return blocksOf(message?.content).flatMap((block) => {
    if (block?.type === 'text') return [{ source, size: textSize(block.text) }];
    if (block?.type !== 'tool_result') return [];
    const made = calls.get(block.tool_use_id);
    if (made?.synthetic) return [];
    return [{ source: `result: ${made?.name ?? 'unknown'}`, size: plainText(block.content).length }];
  });
}

// Maps each tool_use id in one file to its tool name, and marks the synthetic calls.
function toolCalls(entries) {
  const calls = new Map();
  for (const entry of entries) {
    if (entry?.type !== 'assistant') continue;
    for (const block of blocksOf(entry.message?.content)) {
      if (block?.type !== 'tool_use') continue;
      const skill = block.name === 'Skill' && block.input?.skill ? ` ${safeName(block.input.skill)}` : '';
      calls.set(block.id, { name: `${safeName(block.name)}${skill}`, synthetic: entry.message.model === '<synthetic>' });
    }
  }
  return calls;
}

// Finds the responses of one file by the rules of tally, as a map from message id to record index.
function windowResponses(entries, seen, from, to) {
  const responses = new Map();
  entries.forEach((entry, index) => {
    const id = entry?.message?.id;
    if (entry?.type !== 'assistant' || !entry.message?.usage || !id || seen.has(id)) return;
    if (entry.message.model === '<synthetic>') return;
    const at = Date.parse(entry.timestamp);
    if (Number.isNaN(at) || at < from || at > to) return;
    seen.add(id);
    responses.set(id, index);
  });
  return responses;
}

function rankSources(files, from, to) {
  const totals = new Map();
  const seen = new Set();
  for (const file of files) {
    const entries = [...transcriptRecords([file])];
    const responses = windowResponses(entries, seen, from, to);
    if (responses.size > 0) carryFile(entries, responses, totals);
  }
  const all = [...totals.values()].sort((a, b) => b.carried - a.carried || (a.source < b.source ? -1 : 1));
  const sum = all.reduce((total, s) => total + s.carried, 0);
  return all.map((s) => sourceRow(s, sum));
}

const sourceRow = ({ source, items, characters, carried }, sum) => ({
  source,
  items,
  characters,
  carriedTokens: Math.round(carried / 4),
  share: sum > 0 ? Math.round((carried / sum) * 1000) / 10 : 0,
});

// Walks one file in order and adds each text's size and carry to totals.
function carryFile(entries, responses, totals) {
  const calls = toolCalls(entries);
  let open = [];
  let keys = new Set();
  let read = 0;
  let afterBoundary = false;

  const close = (items) => {
    for (const { source, size, start } of items) {
      const readers = read - start;
      if (readers <= 0) continue;
      const row = totals.get(source) ?? { source, items: 0, characters: 0, carried: 0 };
      row.items += 1;
      row.characters += size;
      row.carried += size * readers;
      totals.set(source, row);
    }
  };
  const cut = () => {
    close(open);
    open = [];
    keys = new Set();
  };

  entries.forEach((entry, index) => {
    if (!entry || entry.message?.model === '<synthetic>') return;
    if (entry.type === 'system' && entry.subtype === 'compact_boundary') {
      cut();
      afterBoundary = true;
    }
    if (entry.type === 'user' && entry.isCompactSummary) {
      if (!afterBoundary) cut();
      afterBoundary = false;
    }
    const id = entry.type === 'assistant' ? entry.message?.id : undefined;
    if (id !== undefined) afterBoundary = false;
    if (responses.get(id) === index) read += 1;
    // A response never reads its own text, even when its counted record comes later.
    const start = responses.get(id) > index ? read + 1 : read;
    for (const { source, size, key, snapshot } of contextItems(entry, calls)) {
      if (size === 0 || (key && keys.has(key))) continue;
      if (key) keys.add(key);
      if (snapshot) {
        close(open.filter((item) => item.snapshot));
        open = open.filter((item) => !item.snapshot);
      }
      open.push({ source, size, start, snapshot });
    }
  });
  close(open);
}

function renderSources(sources) {
  const top = sources.slice(0, TOP_SOURCES);
  const other = { source: 'other', items: 0, characters: 0, carriedTokens: 0, share: 0 };
  for (const row of sources.slice(TOP_SOURCES)) {
    for (const key of ['items', 'characters', 'carriedTokens', 'share']) other[key] += row[key];
  }
  return [
    '| Source | Items | Characters | Carried tokens (est.) | Share |',
    '|--------|-------|------------|-----------------------|-------|',
    ...[...top, other].map((r) => `| ${r.source} | ${r.items} | ${r.characters} | ${r.carriedTokens} | ${r.share.toFixed(1)}% |`),
  ].join('\n');
}

const { log, folder, json, sources, until } = parseArgs(process.argv.slice(2));
const text = readText(log);
const pipelineStart = parsePipelineStart(text);
const phases = parsePhases(text, Date.now());
const latestEnd = Math.max(pipelineStart, ...phases.map((p) => p.to));
if (until !== undefined && until < latestEnd) refuse('--until is before the latest End');
const windowEnd = until ?? latestEnd;
const files = listTranscripts(folder);
const result = tally(files, phases, pipelineStart, windowEnd, latestEnd);

const ranked = sources ? rankSources(files, pipelineStart, windowEnd) : undefined;

if (json) process.stdout.write(`${JSON.stringify({ phases: result.rows, total: result.total, sources: ranked })}\n`);
else process.stdout.write(`${renderTable(result)}\n${ranked ? `\n${renderSources(ranked)}\n` : ''}`);
