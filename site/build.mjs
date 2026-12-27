// Builds the website into site/dist. Nothing is uploaded: the folder only exists on this computer.
// Usage: npm run site
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, statSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname, resolve, basename, relative } from 'node:path';
import { COMPONENTS } from './components.mjs';
import { FONTS, COLORS, THEMES, BUTTONS, STYLES, PRINCIPLES } from './data.mjs';
import * as pages from './pages.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');
export const dist = join(root, 'site/dist');

// Every color of every set, for the table on the Colors page.
const hexOf = (css) => Object.fromEntries([...css.matchAll(/--([\w-]+):\s*light-dark\((#\w{6}),\s*(#\w{6})\)/g)].map(([, n, l, d]) => [n, [l.toUpperCase(), d.toUpperCase()]]));
const hexes = () => {
  const deep = hexOf(read('tokens/base.css'));
  return { deep, ...Object.fromEntries(COLORS.filter((c) => c.id !== 'deep').map((c) => [c.id, hexOf(read(`colors/${c.id}.css`))])), ...Object.fromEntries(THEMES.map((t) => [t.id, { ...deep, ...hexOf(read(`themes/${t.id}.css`)) }])) };
};

// One stylesheet for all font sets. Font files are copied beside it, woff2 only. NeoX stays local(), so none of its files are ever copied.
function fontSheet() {
  const files = new Map(), seen = new Set();
  const add = (file) => {
    if (seen.has(file)) return '';
    seen.add(file);
    // Own links first, then imports: an imported sheet comes back with its links already done.
    const parts = readFileSync(file, 'utf8').split(/(@import url\([^)]*\);?)/);
    return parts.map((part) => {
      const from = /^@import url\(['"]?([^'")]+)/.exec(part);
      if (from) return add(resolve(dirname(file), from[1]));
      return part.replace(/,\s*url\([^)]+\)\s*format\(['"]woff['"]\)/g, '').replace(/url\(['"]?([^'")]+)['"]?\)/g, (m, u) => {
        if (/^(data|https?):/.test(u)) return m;
        const source = resolve(dirname(file), u.replace(/[?#].*$/, '')), name = basename(source);
        if (/neox/i.test(name)) throw new Error('NeoX files may not be copied');
        if (files.has(name) && files.get(name) !== source) throw new Error(`Two font files called ${name}`);
        files.set(name, source);
        return `url(./fonts/${name})`;
      });
    }).join('');
  };
  const css = ['sea', 'neox', 'plex', 'poster', 'letter'].map((f) => add(join(root, `fonts/${f}.css`))).join('\n');
  return { css, files };
}

export function build() {
  const out = new Map();
  const { css, files } = fontSheet();
  const inline = (p) => read(p);
  out.set('index.html', pages.home());
  out.set('components/index.html', pages.componentIndex());
  COMPONENTS.forEach((c, i) => out.set(`components/${c.id}.html`, pages.componentPage(c, i)));
  out.set('styles.html', pages.styles());
  out.set('colors.html', pages.colors(hexes()));
  out.set('fonts.html', pages.fonts());
  out.set('your-style.html', pages.yourStyle());
  out.set('principles.html', pages.principles());
  out.set('assets/fonts.css', css);
  out.set('assets/endless.css', ['tokens/base.css', ...COLORS.filter((c) => c.id !== 'deep').map((c) => `colors/${c.id}.css`), ...THEMES.map((t) => `themes/${t.id}.css`),
    'components/controls.css', 'components/shapes.css', 'components/buttons.css', 'components/parts.css', 'components/page.css', 'site/site.css'].map(inline).join('\n').replace(/@import url\([^)]*\);?/g, ''));
  out.set('assets/look.js', read('site/look.js'));
  const names = (list) => Object.fromEntries(list.map((o) => [o.id, o.name]));
  const data = { color: names([...COLORS, ...THEMES]), type: names(FONTS), button: names(BUTTONS), npm: Object.fromEntries(FONTS.map((f) => [f.id, f.npm])), also: Object.fromEntries(FONTS.map((f) => [f.id, f.also || []])), themes: THEMES.map((t) => t.id), styles: Object.fromEntries(STYLES.map((o) => [o.id, o.look])), principles: PRINCIPLES };
  out.set('assets/endless.js', `const LOOKS = ${JSON.stringify(data)};\n${read('components/controls.js')}\n${read('components/parts.js')}\n${read('site/site.js')}`);
  const copies = new Map([...files].map(([name, from]) => [`assets/fonts/${name}`, from]));
  for (const d of ['fonts/latin', 'fonts/punct']) for (const f of readdirSync(join(root, d))) if (/^LICENSE/.test(f)) copies.set(`assets/fonts/${f}`, join(root, d, f));
  for (const f of ['wreck.jpg', 'hatch.jpg']) copies.set(`img/${f}`, join(root, 'sample/img', f));
  return { out, copies };
}

const walk = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])) : []);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { out, copies } = build();
  let bytes = 0;
  for (const [name, text] of out) { const to = join(dist, name); mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, text); bytes += Buffer.byteLength(text); }
  for (const [name, from] of copies) {
    const to = join(dist, name), size = statSync(from).size; bytes += size;
    if (existsSync(to) && statSync(to).size === size) continue;
    mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to);
  }
  // Pages and files that are no longer part of the site.
  for (const f of walk(dist)) if (!out.has(relative(dist, f)) && !copies.has(relative(dist, f))) rmSync(f);
  console.log(`Built ${[...out.keys()].filter((k) => k.endsWith('.html')).length} pages, ${copies.size} font and photo files, ${(bytes / 1048576).toFixed(1)} MB in site/dist`);
}
