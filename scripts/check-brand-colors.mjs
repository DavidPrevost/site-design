// Fails if the theme uses any color outside the official brand palette.
// Theme editor changes are written back to config/, so this also catches
// off-brand colors picked later in the editor.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;

// The official brand colors, plus white and black.
const ALLOWED = new Map([
  ['CDA381', 'tan (logo)'],
  ['9B6452', 'rust (logo)'],
  ['887162', 'taupe (logo)'],
  ['263E4A', 'navy (logo, accents only)'],
  ['A77B5A', 'caramel (label)'],
  ['2E190C', 'espresso (label)'],
  ['F0DDCC', 'cream (label)'],
  ['FFFFFF', 'white'],
  ['000000', 'black'],
]);

const SOURCES = [
  { dir: 'layout' },
  { dir: 'sections' },
  { dir: 'snippets' },
  { dir: 'blocks' },
  { dir: 'templates' },
  { dir: 'config' },
  { dir: 'assets', only: /\.(css|svg)$/ },
];

// Skips link targets such as href="#add" or "/#compare".
const HEX = /(?<!href=["'])(?<![/\w])#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})(?![\w-])/gi;
// Mixed or literal rgb/hsl colors create shades outside the palette. Shadows
// may use rgba(var(--shadow-rgb), alpha): espresso at partial opacity.
const MIXES = [
  { pattern: /color-mix\(/g, label: 'color-mix()' },
  { pattern: /\b(?:rgba?|hsla?)\((?!var\(--shadow-rgb\))/g, label: 'literal rgb()/hsl() color' },
];

const expand = (hex) => (hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex).toUpperCase();

function files(dir, only) {
  const path = join(ROOT, dir);
  let entries;
  try {
    entries = readdirSync(path);
  } catch {
    return [];
  }
  return entries.flatMap((name) => {
    const full = join(path, name);
    if (statSync(full).isDirectory()) return files(join(dir, name), only);
    return !only || only.test(name) ? [full] : [];
  });
}

const problems = [];
for (const { dir, only } of SOURCES) {
  for (const file of files(dir, only)) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, index) => {
      const where = `${relative(ROOT, file)}:${index + 1}`;
      for (const match of line.matchAll(HEX)) {
        if (!ALLOWED.has(expand(match[1]))) problems.push(`${where}  ${match[0]} is not a brand color`);
      }
      for (const { pattern, label } of MIXES) {
        if (pattern.test(line)) problems.push(`${where}  ${label} creates an off-palette shade`);
        pattern.lastIndex = 0;
      }
    });
  }
}

if (problems.length) {
  console.error('Brand color check failed. Allowed colors:');
  for (const [hex, name] of ALLOWED) console.error(`  #${hex}  ${name}`);
  console.error('');
  for (const line of problems) console.error(`  ${line}`);
  process.exit(1);
}
console.log('Brand color check passed: every color in the theme is from the brand palette.');
