// Small helpers. Every text needs both languages: leaving one out stops the build.
const need = (en, zh) => { if (!en || !zh) throw new Error(`Text without both languages: ${en ?? ''} / ${zh ?? ''}`); };
export const T = (en, zh) => { if (Array.isArray(en)) [en, zh] = en; need(en, zh); return en === zh ? en : `<span class="t" lang="en">${en}</span><span class="t" lang="zh-Hans">${zh}</span>`; };
const attr = (name) => (en, zh) => { if (Array.isArray(en)) [en, zh] = en; need(en, zh); return `data-en-${name}="${en}" data-zh-${name}="${zh}"`; };

// An example is written once. "live" draws both languages for the page; "en" and "zh" draw the code people copy.
export const LIVE = { lang: 'live', T, label: attr('label'), hold: attr('placeholder'), alt: (en, zh) => `${attr('alt')(en, zh)} alt=""`, missing: attr('missing'), img: (f) => `{root}img/${f}` };
const plain = (i) => {
  const pick = (en, zh) => { if (Array.isArray(en)) [en, zh] = en; need(en, zh); return i ? zh : en; };
  const as = (name) => (en, zh) => `${name}="${pick(en, zh)}"`;
  return { lang: i ? 'zh' : 'en', T: pick, label: as('aria-label'), hold: as('placeholder'), alt: as('alt'), missing: attr('missing'), img: (f) => `img/${f}` };
};
export const EN = plain(0), ZH = plain(1);

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const html = (src) => src.replace(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g, (m) => m[0] !== '<' ? esc(m)
  : `<i>${esc(m).replace(/=("[^"]*")/g, '=<b>$1</b>')}</i>`);
const js = (src) => esc(src).replace(/(\/\/.*$)|('[^'\n]*')/gm, (m, c) => (c ? `<i>${m}</i>` : `<b>${m}</b>`));
let count = 0;
export const resetIds = () => { count = 0; };
const box = (id, inner, copy, wrap) => `<div class="code${wrap ? ' words' : ''}"><pre tabindex="0" ${attr('label')('Text to copy', '可以复制的内容')}><code id="${id}">${inner}</code></pre><button class="quiet small" type="button" data-copy="${id}">${copy}</button></div>`;
const COPY = () => T('Copy', '复制');
/* code(kind, x => source): shows the English source to English readers and the Chinese one to Chinese readers. */
export const code = (kind, make) => {
  const id = `code-${++count}`, paint = kind === 'js' ? js : html;
  const [en, zh] = [make(EN).trim(), make(ZH).trim()];
  return box(id, en === zh ? paint(en) : `<span class="t" lang="en" translate="no">${paint(en)}</span><span class="t" lang="zh-Hans" translate="no">${paint(zh)}</span>`, COPY());
};
export const words = (en, zh, id = `code-${++count}`) => box(id, en === undefined ? '' : T(esc(en), esc(zh)), COPY(), true);
export const icon = {
  add: 'M12 4v16M4 12h16', search: 'M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M15.5 15.5L20.5 20.5', edit: 'M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4',
  close: 'M5 5l14 14M19 5L5 19', more: 'M4 7h16M4 12h16M4 17h9',
};
export const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[name]}"/></svg>`;
export const lens = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 13a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M18.4 18.4L31.25 31.25"/></svg>';
