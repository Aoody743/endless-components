// Checks tokens, contrast and banned styles.
// Usage: node scripts/check.mjs [extra folders or css/html files to scan]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { build } from './build-sample.mjs';
import { build as buildSite, dist } from '../site/build.mjs';

const root = new URL('..', import.meta.url).pathname.replaceAll('%20', ' ');
const read = (p) => readFileSync(p, 'utf8');
const problems = [];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const colors = (css) => Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi)]
    .map(([, name, light, dark]) => [name, { light: light.toUpperCase(), dark: dark.toUpperCase() }]));

const PAIRS = [
  ...['text', 'text-2', 'muted', 'accent', 'good', 'warn', 'danger'].flatMap((c) => [[c, 'bg', 4.5], [c, 'surface', 4.5]]),
  ['line-strong', 'bg', 3], ['line-strong', 'surface', 3],
  ['on-accent', 'accent', 4.5], ['on-accent', 'water', 4.5], ['on-accent', 'danger', 4.5], ['on-accent', 'danger-water', 4.5], ['text', 'selection', 4.5],
];
// The water in the main button: 45% accent, 55% text. Keep in step with --water in buttons.css.
const mix = (a, b) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * 0.45 + parseInt(b.slice(i, i + 2), 16) * 0.55).toString(16).padStart(2, '0')).join('');
const over = (set, name) => ({ light: mix(set[name].light, set.text.light), dark: mix(set[name].dark, set.text.dark) });
const withWater = (set) => ({ ...set, water: over(set, 'accent'), 'danger-water': over(set, 'danger') });

const base = colors(read(join(root, 'tokens/base.css')));
const checkContrast = (label, set) => {
  for (const [fg, bg, min] of PAIRS) for (const mode of ['light', 'dark']) {
    if (!set[fg] || !set[bg]) { problems.push(`${label}: missing --${set[fg] ? bg : fg}`); continue; }
    const ratio = contrast(set[fg][mode], set[bg][mode]);
    if (ratio < min) problems.push(`${label} ${mode}: --${fg} on --${bg} is ${ratio.toFixed(2)}, needs ${min}`);
  }
};
checkContrast('base', withWater(base));

// A color set replaces every color, so nothing leaks in from the default one.
const palettes = readdirSync(join(root, 'colors')).filter((f) => f.endsWith('.css'));
for (const file of palettes) {
  const own = colors(read(join(root, 'colors', file)));
  for (const name of Object.keys(base)) if (!own[name]) problems.push(`colors/${file}: missing --${name}`);
  for (const name of Object.keys(own)) if (!base[name]) problems.push(`colors/${file}: --${name} is not a base token`);
  if (Object.keys(base).every((name) => own[name])) checkContrast(`colors/${file}`, withWater(own));
}

const themes = readdirSync(join(root, 'themes')).filter((f) => f.endsWith('.css'));
for (const file of themes) {
  const css = read(join(root, 'themes', file));
  const own = colors(css);
  for (const name of Object.keys(own)) if (!base[name]) problems.push(`${file}: --${name} is not a base token`);
  if (file !== 'template.css' && !/Signature:\s*[^<\s]/.test(css)) problems.push(`${file}: no signature in the header comment`);
  checkContrast(file, withWater({ ...base, ...own }));
}

const doc = read(join(root, 'DESIGN.md'));
for (const mode of ['light', 'dark']) {
  const block = doc.match(new RegExp(`^  ${mode}:\\n((?:    .+\\n)+)`, 'm'))?.[1] ?? '';
  const listed = Object.fromEntries([...block.matchAll(/([\w-]+): "(#\w{6})"/g)].map(([, n, v]) => [n, v.toUpperCase()]));
  for (const name of new Set([...Object.keys(base), ...Object.keys(listed)])) {
    if (listed[name] !== base[name]?.[mode]) problems.push(`DESIGN.md ${mode}.${name} is ${listed[name] ?? 'missing'}, base.css has ${base[name]?.[mode] ?? 'nothing'}`);
  }
}

const BANNED = [
  ['uppercase', /text-transform:\s*uppercase/, 'capitals do not exist in Chinese'],
  ['glass', /backdrop-filter\s*:/, 'no frosted glass'],
  ['gradient-text', /background-clip:\s*text/, 'no gradient text'],
  ['gradient', /(?<!repeating-)(?:linear|radial|conic)-gradient\(/, 'no gradients on the interface'],
  ['browser-control', /<select\b|type=["'](?:date|time|month|week|datetime-local|number|color)["']/, 'use the controls in docs/controls.md'],
  ['browser-popup', /(?<![\w.])(?:window\.)?(?:alert|confirm|prompt)\(/, 'use a tide or a notice, see docs/parts.md'],
  ['browser-tooltip', /<(?!abbr|iframe|svg)[a-z][^>]*\stitle=/, 'use aria-label or data-flag, see docs/parts.md'],
  ['rounded', /border-radius:(?!\s*(?:0\s*[;}]|var\(--radius\)))/, 'corners are square, or use --radius'],
];
const walk = (p) => statSync(p).isDirectory()
  ? readdirSync(p).filter((f) => !['node_modules', '.git', 'dist'].includes(f)).flatMap((f) => walk(join(p, f)))
  : /\.(css|html|m?[jt]sx?|astro|vue|svelte)$/.test(p) ? [p] : [];
const scanned = [...['tokens', 'colors', 'themes', 'components', 'sample', 'site'].map((d) => join(root, d)), ...process.argv.slice(2)].flatMap(walk);
for (const file of scanned) {
  const text = read(file);
  const allowed = [...text.matchAll(/allow:\s*([\w-]+)/g)].map((m) => m[1]);
  const lines = text.split('\n');
  for (const [id, pattern, why] of BANNED) {
    if (allowed.includes(id)) continue;
    lines.forEach((line, i) => pattern.test(line) && problems.push(`${file.replace(root, '')}:${i + 1} ${id}: ${why}`));
  }
  if (!/tokens|colors|themes/.test(file.replace(root, ''))) {
    lines.forEach((line, i) => /(?:color|background|border|fill|stroke)[\w-]*:[^;]*#[0-9a-f]{3,8}\b/i.test(line)
      && problems.push(`${file.replace(root, '')}:${i + 1} raw-color: use a token`));
  }
}

if (read(join(root, 'index.html')) !== build()) problems.push('index.html is out of date: run npm run sample');

// The website: up to date, every link leads somewhere, nothing private and no NeoX files inside.
if (existsSync(dist)) {
  const { out, copies } = buildSite();
  const has = (p) => out.has(p) || copies.has(p);
  for (const [name, text] of out) {
    const at = join(dist, name);
    if (!existsSync(at) || read(at) !== text) { problems.push('site/dist is out of date: run npm run site'); break; }
  }
  for (const [name, text] of out) {
    if (/\/Users\/|\/home\/|[A-Z]:\\Users/.test(text)) problems.push(`site/dist/${name} contains a path from this computer`);
    const links = name.endsWith('.html') ? [...text.matchAll(/\s(?:href|src)="([^"#]+)/g)].map((m) => m[1]) : name.endsWith('.css') ? [...text.matchAll(/url\(["']?(\.[^"')]+)/g)].map((m) => m[1]) : [];
    for (const to of new Set(links)) if (!/^(?:[a-z]+:|&lt;)/.test(to) && !has(posix.join(posix.dirname(name), to))) problems.push(`site/dist/${name} links to ${to}, which does not exist`);
  }
  for (const name of copies.keys()) if (/neox/i.test(name)) problems.push(`site/dist/${name}: NeoX files may not be published`);
}

if (problems.length) {
  console.error(problems.join('\n') + `\n\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${palettes.length + 1} color sets and ${themes.length} themes pass contrast, DESIGN.md matches, ${scanned.length} files scanned`);
