import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';

const root = path.resolve('src/content/docs');
const compilerRoot = process.env.NSHARP_ROOT ? path.resolve(process.env.NSHARP_ROOT) : path.resolve('..');
const pages = [];
function walk(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, entry.name); if (entry.isDirectory()) walk(full); else if (/\.(md|mdx)$/.test(entry.name)) pages.push(full); } }
walk(root);
const knownRoutes = new Set(pages.map(file => '/' + path.relative(root, file).replace(/\\/g, '/').replace(/\.(md|mdx)$/, '').replace(/\/index$/, '') + '/'));
let failures = 0;
let verified = 0;
let nsharpBlocks = 0;
for (const file of pages) {
  const source = fs.readFileSync(file, 'utf8');
  if (/```nsharp(?:\s|$)/.test(source)) nsharpBlocks += [...source.matchAll(/^```nsharp(?:\s+[^\n]*)?\s*$/gm)].length;
  if (file.includes(`${path.sep}learn${path.sep}`) && path.basename(file) !== 'index.mdx') {
    for (const heading of ['Objectives', 'Common mistakes', 'Exercise', 'Quick quiz']) if (!new RegExp(`^## ${heading}$`, 'm').test(source)) { console.error(`${path.relative(root,file)}: missing lesson section "${heading}"`); failures++; }
  }
  for (const match of source.matchAll(/\]\((\/[^)#]+)\)/g)) {
    const target = match[1];
    if (/\.(png|svg|pdf|zip|json)$/.test(target)) continue;
    if (!knownRoutes.has(target) && target !== '/') { console.error(`${path.relative(root,file)}: missing internal route ${target}`); failures++; }
  }
  const snippets = [...source.matchAll(/^```nsharp\s+verify=(\d+)(?:\s+file=([^\s]+))?\s*\r?\n([\s\S]*?)^```\s*$/gm)];
  const groups = new Map();
  for (const [index, match] of snippets.entries()) {
    const groupKey = match[2] ? `project-${match[1]}` : `single-${index}`;
    if (!groups.has(groupKey)) groups.set(groupKey, { expected: Number(match[1]), files: [] });
    groups.get(groupKey).files.push({ name: match[2] || `example-${index}.n`, source: match[3] });
  }
  for (const group of groups.values()) {
    verified++;
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'nsharp-doc-'));
    const srcPaths = group.files.map(file => { const outputPath = path.join(temp, file.name); fs.writeFileSync(outputPath, file.source); return outputPath; });
    const output = path.join(temp, 'main.bin');
    const manifest = path.join(temp, 'main.json');
    const linkNames = new Set(group.files.map(file => file.source.match(/^#link\s+([^\s]+)/m)?.[1] || 'main.link'));
    for (const linkName of linkNames) fs.writeFileSync(path.join(temp, linkName), '');
    const py = process.env.NSHARP_PYTHON || (process.platform === 'win32' ? 'py' : 'python3');
    const args = py === 'py' ? ['-3', 'nsc.py', 'build', ...srcPaths, '--target', 'x86_64-none', '--abi', 'nsharp64-v0', '--entry', 'Main.main', '--base', '0x100000', '--output', output, '--manifest', manifest] : ['nsc.py', 'build', ...srcPaths, '--target', 'x86_64-none', '--abi', 'nsharp64-v0', '--entry', 'Main.main', '--base', '0x100000', '--output', output, '--manifest', manifest];
    const compile = spawnSync(py, args, { cwd: compilerRoot, encoding: 'utf8' });
    const runner = py === 'py' ? ['-3', 'nsrun.py', output, '--manifest', manifest] : ['nsrun.py', output, '--manifest', manifest];
    const run = compile.status === 0 ? spawnSync(py, runner, { cwd: compilerRoot, encoding: 'utf8' }) : null;
    const actual = run?.status === 0 ? Number(run.stdout.match(/returned\s+(-?\d+)/)?.[1]) : run?.status;
    if (compile.status !== 0 || actual !== group.expected) { console.error(`${path.relative(root,file)}: example expected exit ${group.expected}, got ${actual ?? 'compile failure'}\n${compile.stderr || compile.stdout || ''}${run?.stderr || ''}`); failures++; }
    fs.rmSync(temp, { recursive: true, force: true });
  }
}
console.log(`Checked ${pages.length} documentation pages, ${nsharpBlocks} N# code blocks, ${verified} executable examples, ${failures} failures.`);
if (failures) process.exitCode = 1;
