#!/usr/bin/env node
/**
 * Writes a copy of each file with its comments blanked out, so a review can
 * score the code without seeing them. Every line keeps its number, so a
 * finding in a copy points at the same line in the original.
 *
 * Usage: node strip-comments.mjs --out <dir> <file>...
 *
 * - TypeScript and JavaScript (.ts .tsx .mts .cts .js .jsx .mjs .cjs) are parsed with the
 *   project's own `typescript` package, resolved from the current folder.
 * - Python (.py) goes to strip_comments.py beside this script, which also blanks docstrings.
 * - Tool directives stay: `@ts-expect-error`, `eslint-disable`, `# noqa`, `# type: ignore` and
 *   the like. They change what the tools check, so they are code.
 * - Copies land at <dir>/<path relative to the current folder>.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { parseArgs } from 'node:util';

const SCRIPT_EXTENSIONS = new Set(['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs']);
const DIRECTIVE = /^(\/\/\/\s*<reference|\/\/\s*(@ts-|eslint-|prettier-ignore|biome-ignore)|\/\*\s*(eslint|global)\b)/;

const { values, positionals: files } = parseArgs({ options: { out: { type: 'string' } }, allowPositionals: true });
if (!values.out || files.length === 0) fail('usage: strip-comments.mjs --out <dir> <file>...');

const scripts = files.filter((file) => SCRIPT_EXTENSIONS.has(path.extname(file)));
const python = files.filter((file) => path.extname(file) === '.py');
const other = files.filter((file) => !scripts.includes(file) && !python.includes(file));
if (other.length) fail(`no comment syntax known for: ${other.join(', ')}`);

const removed = stripScripts(scripts, values.out) + stripPython(python, values.out);
console.log(`stripped ${files.length} files into ${values.out}, ${removed} comments removed`);

function stripScripts(paths, out) {
  if (paths.length === 0) return 0;
  const ts = loadTypeScript();
  let removed = 0;
  for (const file of paths) {
    const text = readFileSync(file, 'utf8');
    const ranges = commentRanges(ts, file, text).filter((range) => !DIRECTIVE.test(text.slice(range.pos, range.end)));
    removed += ranges.length;
    writeCopy(out, file, blank(text, ranges));
  }
  return removed;
}

function stripPython(paths, out) {
  if (paths.length === 0) return 0;
  const helper = path.join(import.meta.dirname, 'strip_comments.py');
  const run = spawnSync('python3', ['-I', helper, '--out', out, ...paths], { encoding: 'utf8' });
  if (run.status !== 0) fail(`strip_comments.py failed: ${run.stderr.trim() || run.error?.message}`);
  return Number(run.stdout.trim());
}

function loadTypeScript() {
  try {
    return createRequire(path.join(process.cwd(), 'package.json'))('typescript');
  } catch {
    fail('no `typescript` package in this project. Run from the project root after installing its dependencies.');
  }
}

function commentRanges(ts, file, text) {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, scriptKind(ts, file));
  const found = new Map();
  const collect = (ranges) => ranges?.forEach((range) => found.set(range.pos, range));
  const visit = (node) => {
    if (node.kind !== ts.SyntaxKind.JsxText) {
      collect(ts.getLeadingCommentRanges(text, node.pos));
      collect(ts.getTrailingCommentRanges(text, node.end));
    }
    node.getChildren(source).forEach(visit);
  };
  visit(source);
  return [...found.values()];
}

function scriptKind(ts, file) {
  const extension = path.extname(file);
  if (extension === '.tsx') return ts.ScriptKind.TSX;
  if (extension === '.jsx') return ts.ScriptKind.JSX;
  return ['.js', '.mjs', '.cjs'].includes(extension) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
}

function blank(text, ranges) {
  const chars = [...text];
  const offsets = [];
  for (let index = 0, offset = 0; index < chars.length; offset += chars[index].length, index++) offsets.push(offset);
  const blanked = new Set(ranges.flatMap((range) => spanIndices(offsets, range)));
  return chars
    .map((char, index) => (blanked.has(index) && char !== '\n' && char !== '\r' ? ' ' : char))
    .join('')
    .replace(/[ \t]+$/gm, '');
}

function spanIndices(offsets, { pos, end }) {
  return offsets.flatMap((offset, index) => (offset >= pos && offset < end ? [index] : []));
}

function writeCopy(out, file, text) {
  const relative = path.relative(process.cwd(), path.resolve(file)).replace(/^(\.\.[/\\])+/, '');
  const target = path.join(out, relative);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
}

function fail(message) {
  console.error(`strip-comments: ${message}`);
  process.exit(1);
}
