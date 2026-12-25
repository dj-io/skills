#!/usr/bin/env node
/**
 * Builds an explainer: one self-contained HTML file that steps through a flow
 * in the real code. It reads a stage list (see references/format.md), pulls
 * each stage's lines from the file itself, so the code shown is the code in
 * the repo, stamps the commit, writes the page and opens it.
 *
 * Usage: node explain.mjs --data <stages.json> [--root <repo root>] [--out <dir>] [--no-open]
 *
 * - --root defaults to the git top level of the current folder; stage files are relative to it.
 * - --out defaults to ~/Developer/explainers/<repo>/. The page is <topic>.html, and the stage list
 *   is kept beside it as <topic>.json, so a follow-up edits that and runs this again.
 * - Every problem in the stage list is reported at once, and nothing is written until there are none.
 */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

const TEMPLATE = path.join(import.meta.dirname, '..', 'assets', 'stepper.html');
const PLACEHOLDER = '/*__EXPLAINER_DATA__*/';
const LIMITS = { stages: [2, 12], ideas: [2, 3], moments: 3, codeLines: 80, notes: 3, does: 140 };

const options = readOptions();
const root = options.root ?? gitTopLevel(process.cwd()) ?? process.cwd();
const input = JSON.parse(readFileSync(options.data, 'utf8'));
const problems = [];
const explainer = build(input);
if (problems.length) fail(`the stage list has ${problems.length} problem(s):\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);

const outDir = options.out ?? path.join(os.homedir(), 'Developer', 'explainers', explainer.repo);
const page = path.join(outDir, `${explainer.topic}.html`);
mkdirSync(outDir, { recursive: true });
writeFileSync(page, readFileSync(TEMPLATE, 'utf8').replace(PLACEHOLDER, () => scriptSafe(JSON.stringify(explainer))));
const kept = path.join(outDir, `${explainer.topic}.json`);
if (path.resolve(options.data) !== path.resolve(kept)) copyFileSync(options.data, kept);
if (options.open) openInBrowser(page);
console.log(page);

function readOptions() {
  const { values } = parseArgs({
    options: {
      data: { type: 'string' },
      root: { type: 'string' },
      out: { type: 'string' },
      'no-open': { type: 'boolean', default: false },
    },
  });
  if (!values.data) fail('usage: explain.mjs --data <stages.json> [--root <repo root>] [--out <dir>] [--no-open]');
  return { data: values.data, root: values.root && path.resolve(values.root), out: values.out && path.resolve(values.out), open: !values['no-open'] };
}

/** The explainer the page draws: the input checked, each stage's code read from its file, and the commit it was read at. */
function build(input) {
  const stages = Array.isArray(input.stages) ? input.stages : [];
  const ideas = input.ideas ?? [];
  required(input.title, 'title');
  if (stages.length < LIMITS.stages[0] || stages.length > LIMITS.stages[1]) problems.push(`stages: ${stages.length}; an explainer has ${LIMITS.stages.join(' to ')}`);
  if (ideas.length < LIMITS.ideas[0] || ideas.length > LIMITS.ideas[1]) problems.push(`ideas: ${ideas.length}; an explainer sticks to ${LIMITS.ideas.join(' or ')}`);
  const moments = stages.filter((stage) => stage.moment).length;
  if (moments > LIMITS.moments) problems.push(`moments: ${moments}; save punchy lines for at most ${LIMITS.moments} big moments`);
  return {
    title: input.title,
    question: input.question,
    summary: input.summary,
    ideas,
    repo: input.repo ?? path.basename(root),
    topic: input.topic ?? slug(input.title ?? 'explainer'),
    commit: commitStamp(root),
    stages: stages.map((stage, index) => buildStage(stage, `stage ${index + 1} (${stage.name ?? 'unnamed'})`)),
  };
}

function buildStage(stage, where) {
  required(stage.name, `${where}: name`);
  required(stage.file, `${where}: file`);
  required(stage.does, `${where}: does`);
  if (stage.does && stage.does.length > LIMITS.does) problems.push(`${where}: does is ${stage.does.length} characters; keep it to one line (${LIMITS.does})`);
  for (const [index, decision] of (stage.decisions ?? []).entries())
    for (const field of ['title', 'chose', 'because']) required(decision[field], `${where}: decision ${index + 1} ${field}`);
  return { ...stage, code: stage.code && readCode(stage.code, stage.file, where) };
}

/** The lines a stage shows, read from the repo, with its focus, notes and arrows checked against them. */
function readCode(code, stageFile, where) {
  const file = code.file ?? stageFile;
  const absolute = path.join(root, file ?? '');
  const [start, end] = code.lines ?? [];
  if (!file || !existsSync(absolute)) return problems.push(`${where}: no file ${file} under ${root}`), undefined;
  const all = readFileSync(absolute, 'utf8').split('\n');
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > all.length)
    return problems.push(`${where}: lines ${JSON.stringify(code.lines)} aren't a range in ${file} (1 to ${all.length})`), undefined;
  if (end - start + 1 > LIMITS.codeLines) problems.push(`${where}: ${end - start + 1} lines; show at most ${LIMITS.codeLines}, the ones this stage is about`);
  const inRange = (line) => Number.isInteger(line) && line >= start && line <= end;
  for (const [from, to] of code.focus ?? []) if (!inRange(from) || !inRange(to)) problems.push(`${where}: focus ${from}-${to} is outside lines ${start}-${end}`);
  for (const note of code.notes ?? []) if (!inRange(note.line)) problems.push(`${where}: note at line ${note.line} is outside lines ${start}-${end}`);
  if ((code.notes ?? []).length > LIMITS.notes) problems.push(`${where}: ${code.notes.length} notes; at most ${LIMITS.notes}`);
  for (const arrow of code.arrows ?? []) if (!inRange(arrow.from) || !inRange(arrow.to)) problems.push(`${where}: arrow ${arrow.from}->${arrow.to} is outside lines ${start}-${end}`);
  return {
    file,
    start,
    text: dedent(all.slice(start - 1, end).map((line) => line.replace(/\t/g, '    ').replace(/\r$/, ''))),
    focus: code.focus ?? [],
    notes: code.notes ?? [],
    arrows: code.arrows ?? [],
    language: path.extname(file).slice(1).toLowerCase(),
  };
}

/** The lines with the indent they all share taken off, so a method deep in a class reads from the left edge. */
function dedent(lines) {
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length);
  const shared = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(shared));
}

function required(value, name) {
  if (typeof value !== 'string' || !value.trim()) problems.push(`${name} is missing`);
}

/** The commit the code was read at, marked when the working tree has changes, so a reader can tell when the page has gone stale. */
function commitStamp(folder) {
  const head = git(folder, 'rev-parse', '--short', 'HEAD');
  if (!head) return undefined;
  return git(folder, 'status', '--porcelain') ? `${head} (with uncommitted changes)` : head;
}

function gitTopLevel(folder) {
  return git(folder, 'rev-parse', '--show-toplevel');
}

function git(folder, ...args) {
  const result = spawnSync('git', args, { cwd: folder, encoding: 'utf8' });
  return result.status === 0 ? result.stdout.trim() : undefined;
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'explainer';
}

/** JSON that can sit inside a <script> element: no `</script>`, no comment openers, no line separators that end a JS string. */
function scriptSafe(json) {
  return json.replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

function openInBrowser(file) {
  const [command, ...args] = process.platform === 'darwin' ? ['open', file] : process.platform === 'win32' ? ['cmd', '/c', 'start', '', file] : ['xdg-open', file];
  spawnSync(command, args, { stdio: 'ignore' });
}

function fail(message) {
  console.error(`explain: ${message}`);
  process.exit(1);
}
