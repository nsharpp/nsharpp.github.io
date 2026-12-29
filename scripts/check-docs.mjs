import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/content/docs');
const pages = [];
function walk(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, entry.name); if (entry.isDirectory()) walk(full); else if (/\.(md|mdx)$/.test(entry.name)) pages.push(full); } }
walk(root);
const knownRoutes = new Set(pages.map(file => '/' + path.relative(root, file).replace(/\\/g, '/').replace(/\.(md|mdx)$/, '').replace(/\/index$/, '') + '/'));
let failures = 0;
let annotated = 0;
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
  for (const match of snippets) {
    annotated++;
    const expected = Number(match[1]);
    const fileName = match[2];
    if (!Number.isInteger(expected) || expected < 0 || expected > 255) { console.error(`${path.relative(root,file)}: invalid expected process exit code ${match[1]}`); failures++; }
    if (!match[3].trim()) { console.error(`${path.relative(root,file)}: empty N# example`); failures++; }
    if (fileName && (path.isAbsolute(fileName) || fileName.split(/[\\/]/).includes('..'))) { console.error(`${path.relative(root,file)}: example file path escapes its project: ${fileName}`); failures++; }
  }
}
console.log(`Checked ${pages.length} documentation pages, ${nsharpBlocks} N# code blocks, ${annotated} example contracts (not executed), ${failures} failures.`);
if (failures) process.exitCode = 1;
