/* The website: the look, copying, and the examples. Needs look.js, controls.js and parts.js. */
const $ = (id) => document.getElementById(id);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const say = (en, zh) => (root.dataset.lang === 'zh' ? zh : en);
const pair = (en, zh) => `<span class="t" lang="en">${en}</span><span class="t" lang="zh-Hans">${zh}</span>`;

/* ---------- What to hand to an AI ---------- */
function lookFiles() {
  const { color, type } = root.dataset, theme = LOOKS.themes.includes(color);
  return [
    ...(theme ? [`themes/${color}.css`] : color === 'deep' ? [] : [`colors/${color}.css`]),
    `fonts/${type}.css`, ...LOOKS.also[type],
  ];
}
const attrs = () => {
  const { color, type, button } = root.dataset;
  return `${LOOKS.themes.includes(color) ? 'data-theme' : 'data-color'}="${color}" data-type="${type}" data-button="${button}"`;
};
function lookPrompt(zh) {
  const files = ['AGENTS.md', 'DESIGN.md', 'docs/', 'tokens/', 'components/', ...lookFiles(), 'fonts/punct.css', 'fonts/punct/', 'fonts/latin/'].join(', ');
  const npm = `npm install ${LOOKS.npm[root.dataset.type].join(' ')}`;
  const neox = root.dataset.type === 'neox';
  return zh ? `请在这个项目里使用 Endless Components。

1. 从 https://github.com/Aoody743/endless-components 把这些复制到 endless/：${files}。
2. 运行：${npm}
   检查字体文件里的 @import 路径能不能找到这些包。
3. 根元素写成：<html lang="zh-Hans" ${attrs()}>
4. 写页面之前先读 endless/AGENTS.md 和 endless/DESIGN.md。只用里面的组件和颜色名，不要圆角，也不要浏览器自带的控件。
5. 所有文字写中文和英文两份，不要逐字翻译。${neox ? '\n6. NeoX 的版权归 X Academy（https://xacademy.cc）。没有得到许可，不要把它的字体文件放进项目，也不要发布。' : ''}`
    : `Use Endless Components in this project.

1. Copy these from https://github.com/Aoody743/endless-components into endless/: ${files}.
2. Run: ${npm}
   Check that the @import paths in the font file can find those packages.
3. Start the page with: <html lang="en" ${attrs()}>
4. Read endless/AGENTS.md and endless/DESIGN.md before you write a page. Use only its components and color names. No rounded corners, and nothing drawn by the browser.
5. Write every text in English and in Chinese. Do not translate word for word.${neox ? '\n6. NeoX is copyright X Academy (https://xacademy.cc). Do not put its font files in the project or publish them without permission.' : ''}`;
}
/* A component we don't have. */
const missingPrompt = (zh, name) => (zh ? `请使用 Endless（https://github.com/Aoody743/endless-components）。先读 AGENTS.md、DESIGN.md 和 docs/parts.md。
做一个新组件：${name}。先看看现有的组件能不能做到，能的话就用现有的，并且告诉我。
它的样子要来自一件真实的东西。只用我们的颜色名和尺寸名，不要圆角，也不要浏览器自带的控件。
所有文字都写中文和英文两份。
做完给我看：平时、按下、不可用、没有内容时的样子，浅色和深色，还有 360px 宽。`
  : `Use Endless (https://github.com/Aoody743/endless-components). Read AGENTS.md, DESIGN.md and docs/parts.md first.
Make a new component: ${name}. First check whether one we have already does the job. If it does, use that and tell me.
Its shape should come from a real thing. Use only our color and size names. No rounded corners, and nothing drawn by the browser.
Write every text in English and in Chinese.
Then show it to me resting, pressed, turned off and empty, in light and dark, and at 360px wide.`);
const lookHtml = () => `<html lang="${say('en', 'zh-Hans')}" ${attrs()}>
<link rel="stylesheet" href="endless/tokens/base.css">
${lookFiles().filter((f) => !LOOKS.also[root.dataset.type].includes(f)).map((f) => `<link rel="stylesheet" href="endless/${f}">`).join('\n')}
<link rel="stylesheet" href="endless/components/controls.css">
<link rel="stylesheet" href="endless/components/buttons.css">
<link rel="stylesheet" href="endless/components/parts.css">
<link rel="stylesheet" href="endless/components/page.css">

<script src="endless/components/controls.js"></script>
<script src="endless/components/parts.js"></script>`;

async function copy(text, name) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch { /* older browsers, and pages opened as files */
    const from = document.activeElement, box = document.createElement('textarea');
    box.value = text; box.className = 'sr'; document.body.append(box); box.select();
    ok = document.execCommand('copy'); box.remove(); from?.focus({ preventScroll: true });
  }
  Endless.notice(ok ? { text: name || say('Copied.', '已复制。') } : { text: say('Your browser blocked copying. Select the text and copy it yourself.', '浏览器不允许复制，请选中文字自己复制。'), tone: 'danger' });
  return ok;
}

/* ---------- The look ---------- */
const night = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.mode || (night.matches ? 'dark' : 'light')) === 'dark';
night.addEventListener('change', () => render());
const hexes = $('hexes') ? JSON.parse($('hexes').textContent) : null;
function render() {
  const { lang, type, color, button, mode = '' } = root.dataset;
  const Lang = lang === 'zh' ? 'zh' : 'en';
  all('[data-en-label]').forEach((el) => el.setAttribute('aria-label', el.dataset[Lang + 'Label']));
  all('[data-en-alt]').forEach((el) => { el.alt = el.dataset[Lang + 'Alt']; });
  all('[data-en-placeholder]').forEach((el) => { el.placeholder = el.dataset[Lang + 'Placeholder']; });
  document.title = document.body.dataset[Lang === 'zh' ? 'titleZh' : 'titleEn'];
  const now = { color, type, button, mode };
  for (const [key, value] of Object.entries(now)) {
    all(`input[type="hidden"][name="s-${key}"]`).forEach((el) => { el.value = value; });
    all(`input[type="radio"]:is([name="s-${key}"], [name="m-${key}"])`).forEach((el) => { el.checked = el.value === value; });
  }
  all('[data-use]').forEach((el) => {
    const [key, value] = el.dataset.use.split(':'), on = root.dataset[key] === value;
    el.setAttribute('aria-pressed', String(on));
    el.textContent = on ? say('In use', '使用中') : say('Use this one', '用这个');
  });
  const style = Object.entries(LOOKS.styles).find(([, l]) => l.join() === [color, type, button].join())?.[0];
  all('[name="m-style"], [name="s-style"]').forEach((el) => { el.checked = el.value === style; });
  all('[data-flip-mode]').forEach((el) => { el.textContent = isDark() ? say('Light', '浅色') : say('Dark', '深色'); });
  all('[data-look-name]').forEach((el) => { el.innerHTML = pair(...LOOKS[el.dataset.lookName][root.dataset[el.dataset.lookName]]); });
  if ($('look-prompt')) $('look-prompt').textContent = lookPrompt(lang === 'zh');
  if ($('look-html')) $('look-html').textContent = lookHtml();
  if (hexes) all('[data-hex]').forEach((el) => {
    const [name, m] = el.dataset.hex.split(':'), value = hexes[color][name][m === 'dark' ? 1 : 0];
    el.lastElementChild.textContent = value;
    el.setAttribute('aria-label', say(`Copy ${value}`, `复制 ${value}`));
  });
  const name = document.querySelector('#rename input');
  if (name && ['', 'Summer on the coast', '海边的夏天'].includes(name.value)) name.value = say('Summer on the coast', '海边的夏天');
  brief(); echo();
  Endless.refresh();
}
function set(key, value) {
  if (key === 'lang') setLang(value);
  else if (value) root.dataset[key] = value;
  else delete root.dataset[key];
  if (LOOKS.themes.includes(root.dataset.color)) root.dataset.theme = root.dataset.color; else delete root.dataset.theme;
  store.set(key, value);
}
const change = (looks) => { Object.entries(looks).forEach(([k, v]) => set(k, v)); render(); };

document.addEventListener('change', (e) => {
  const [, key] = /^[sm]-(color|type|button|mode)$/.exec(e.target.name) || [];
  if (key) change({ [key]: e.target.value });
  if (/^[sm]-style$/.test(e.target.name)) { const [color, type, button] = LOOKS.styles[e.target.value]; change({ color, type, button }); }
});
document.addEventListener('click', (e) => {
  const at = (q) => e.target.closest(q);
  let el;
  if (at('[data-tongue]')) change({ lang: root.dataset.lang === 'zh' ? 'en' : 'zh' });
  else if ((el = at('[data-use]'))) change(Object.fromEntries([el.dataset.use.split(':')]));
  else if (at('[data-flip-mode]')) change({ mode: isDark() ? 'light' : 'dark' });
  else if ((el = at('[data-copy-principles]'))) copy(`${say('Follow these design principles in this project. If I ask for something different, follow me and say so.', '在这个项目里遵守下面的设计原则。如果我要求的不一样，照我说的做，并且告诉我。')}\n\n${rules(root.dataset.lang === 'zh')}`, say('Copied. Paste it to your AI.', '已复制，粘贴给你的 AI。')).then((ok) => ok && Endless.done(el));
  else if ((el = at('[data-ask-missing]'))) copy(missingPrompt(root.dataset.lang === 'zh', document.querySelector('.finder input').value.trim()), say('Copied. Paste it to your AI.', '已复制，粘贴给你的 AI。')).then((ok) => ok && Endless.done(el));
  else if ((el = at('[data-copy-look]'))) copy(lookPrompt(root.dataset.lang === 'zh'), say('Copied. Paste it to your AI.', '已复制，粘贴给你的 AI。')).then((ok) => ok && el.matches('.action') && Endless.done(el));
  else if ((el = at('[data-copy]'))) copy([...$(el.dataset.copy).childNodes].some((n) => n.nodeType === 1 && n.matches('.t')) ? all(`#${el.dataset.copy} > .t`).find((t) => t.offsetParent || t.getClientRects().length).textContent : $(el.dataset.copy).textContent);
  else if ((el = at('[data-hex]'))) copy(el.lastElementChild.textContent, say(`${el.lastElementChild.textContent} copied.`, `已复制 ${el.lastElementChild.textContent}。`));
  else if ((el = at('[data-try]'))) { Endless.busy(el); setTimeout(() => { Endless.busy(el, false); Endless.done(el); }, 1600); }
  else if ((el = at('[data-demo]'))) DEMOS[el.dataset.demo](el);
});

/* ---------- Examples ---------- */
const DEMOS = {
  undo: () => Endless.notice({ text: say('Photo deleted.', '照片已删除。'), action: say('Undo', '撤销'), run: () => Endless.notice({ text: say('Photo is back.', '照片回来了。') }) }),
  plain: () => Endless.notice({ text: say('Link copied.', '链接已复制。') }),
  wrong: () => Endless.notice({ text: say('Not saved. Check your connection.', '没有保存，请检查网络。'), tone: 'danger' }),
};
document.addEventListener('choose', (e) => {
  const name = all('button', e.target).find((b) => b.value === e.detail)?.innerText.trim();
  Endless.notice(e.detail === 'delete' ? { text: say('Photo deleted.', '照片已删除。'), action: say('Undo', '撤销'), run: () => {} } : { text: say(`You chose “${name}”.`, `你选了“${name}”。`) });
});

/* Fonts: a person's own words in every set. */
function echo() {
  const field = $('say');
  if (!field) return;
  const words = field.value.trim(), han = /\p{Script=Han}/u.test(words);
  all('[data-echo]').forEach((el) => {
    el.dataset.rest ??= el.textContent;
    const mine = words && (el.dataset.echo === 'zh') === han;
    el.textContent = mine ? words : el.dataset.rest;
    el.hidden = Boolean(words) && !mine;
  });
}
$('say')?.addEventListener('input', echo);

/* A style that isn't ours: the person's words, then the principles. */
const rules = (zh) => LOOKS.principles.map(([a, b]) => (zh ? `- ${a[1]}。${b[1]}` : `- ${a[0]}. ${b[0]}`)).join('\n');
function ownPrompt(zh, { who, feel, like, no, use = true } = {}) {
  const lines = zh ? [
    `为${who ? `“${who}”` : '这个项目'}设计一种风格。`, `感觉要像：${feel || '⟨一个地方、一个时刻、一种心情⟩'}。`, !!like && `我觉得好看的：${like}。`, !!no && `我不想要的：${no}。`, '',
    '写代码之前，先给我看三个方向，区别不能只是颜色。每个方向说清楚：取自什么真实的东西，让人记住的那个想法，浅色和深色的颜色，中文和英文各用什么字体，主按钮长什么样。然后等我选。', '',
    '设计原则：', rules(true), '', '以我的要求为准。如果和某条原则冲突，照我说的做，并且告诉我。加字体之前，先查它的授权。',
    use && '\n用 Endless Components 来做。从 Endless 文件夹把 AGENTS.md、DESIGN.md、docs/、tokens/、components/ 和 themes/template.css 复制到 endless/，保持原来的文件夹。先读 endless/AGENTS.md 和 endless/docs/themes.md，再把这个风格写成 endless/themes/⟨名字⟩.css。需要圆角的话，在那里改 --radius。',
  ] : [
    `Design a style for ${who || 'this project'}.`, `It should feel like: ${feel || '⟨a place, a moment or a mood⟩'}.`, !!like && `I love the look of: ${like}.`, !!no && `I don’t want: ${no}.`, '',
    'Before you write any code, show me three directions that differ in more than color. For each one, tell me the real thing it comes from, the one idea people will remember, the colors for light and dark, a font for English and one for Chinese, and what the main button looks like. Then wait for me to choose.', '',
    'Design principles:', rules(false), '', 'My request comes first. If it disagrees with a principle, follow me and say so. Check the license of a font before you add it.',
    use && '\nBuild it with Endless Components. Copy AGENTS.md, DESIGN.md, docs/, tokens/, components/ and themes/template.css from the Endless folder into endless/, keeping the folders. Read endless/AGENTS.md and endless/docs/themes.md, then write the style as endless/themes/⟨name⟩.css. If it needs round corners, change --radius there.',
  ];
  return lines.filter((l) => l || l === '').join('\n');
}
function brief() {
  if (!$('brief')) return;
  const [who, feel, like, no] = ['who', 'feel', 'like', 'no'].map((k) => $('b-' + k).value.trim().replace(/[.。]+$/, ''));
  $('brief-prompt').textContent = ownPrompt(root.dataset.lang === 'zh', { who, feel, like, no, use: $('b-use').checked });
}
$('brief')?.addEventListener('input', brief);
$('brief')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!$('b-feel').value.trim()) return $('b-feel').focus();
  if (await copy($('brief-prompt').textContent, say('Copied. Paste it to your AI.', '已复制，粘贴给你的 AI。'))) Endless.done(e.target.querySelector('.action'));
});

/* Home: wear a style on the example page, or ask for another. */
document.addEventListener('change', (e) => {
  if (e.target.name === 'try') { const [color, type, button] = LOOKS.styles[e.target.value]; Object.assign($('worn').dataset, { color, type }); $('worn').querySelector('.action').dataset.button = button; Endless.refresh($('worn')); }
});
$('use-worn')?.addEventListener('click', () => { const [color, type, button] = LOOKS.styles[document.querySelector('[name="try"]:checked').value]; change({ color, type, button }); });
$('wish')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!$('wish-feel').value.trim()) return $('wish-feel').focus();
  if (await copy(ownPrompt(root.dataset.lang === 'zh', { feel: $('wish-feel').value.trim().replace(/[.。]+$/, '') }), say('Copied. Paste it to your AI.', '已复制，粘贴给你的 AI。'))) Endless.done(e.submitter || e.target.querySelector('.action'));
});

/* Styles */
document.addEventListener('change', (e) => { if (e.target.name === 'scene') all('[data-is]').forEach((el) => { el.hidden = el.dataset.is !== e.target.value; Endless.refresh(el); }); });
$('shuffle')?.addEventListener('click', () => {
  const other = (key, skip = []) => { const ids = Object.keys(LOOKS[key]).filter((id) => id !== root.dataset[key] && !skip.includes(id)); return ids[Math.floor(Math.random() * ids.length)]; };
  change({ color: other('color', LOOKS.themes), type: other('type'), button: other('button') });
});

/* Coming back to a page keeps the look chosen on another one. */
addEventListener('pageshow', (e) => { if (e.persisted) { ['lang', 'color', 'type', 'button', 'mode'].forEach((k) => { const v = store.get(k); if (v !== null) set(k, v); }); render(); } });
render();
