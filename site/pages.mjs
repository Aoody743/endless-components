// The pages of the website. Texts are written with T(en, zh).
import { T, LIVE, code, words, svg, lens, resetIds } from './kit.mjs';
import { COLORS, FONTS, BUTTONS, TOKENS, STYLES, PRINCIPLES, FIND } from './data.mjs';
import { COMPONENTS, GROUPS } from './components.mjs';

const L = LIVE.label;
const NAV = [['styles.html', 'Styles', '风格'], ['components/index.html', 'Components', '组件'], ['principles.html', 'Principles', '原则']];
const MORE = [['your-style.html', 'Your own style', '你自己的风格'], ['colors.html', 'Colors', '颜色'], ['fonts.html', 'Fonts', '字体']];
const FILE = { buttons: 'components/buttons.css', controls: 'components/controls.css', parts: 'components/parts.css' };

const styleLine = (name, on, label = ['Style', '风格']) => `<fieldset data-choices class="choices style-line" ${L(...label)}>${STYLES.map((o) => `<label><input type="radio" name="${name}" value="${o.id}"${o.id === on ? ' checked' : ''}><span>${T(o.name)}</span></label>`).join('')}</fieldset>`;
const link = (current) => ([href, a, b]) => `<a href="{root}${href}"${href === current ? ' aria-current="page"' : ''}>${T(a, b)}</a>`;

const nav = (current, list = NAV) => list.map(link(current)).join('\n    ');
const header = (current) => `<header class="top grid">
  <a class="brand" href="{root}index.html">Endless</a>
  <nav class="wide-nav" ${L('Site', '网站')}>
    ${nav(current)}
  </nav>
  <button class="tongue" type="button" data-tongue><span class="t" lang="en"><span lang="zh-Hans">中文</span></span><span class="t" lang="zh-Hans"><span lang="en">English</span></span></button>
  <button class="tongue mode" type="button" data-flip-mode></button>
  <button class="tongue open-nav" type="button" data-opens="nav">${T('Menu', '菜单')}</button>
</header>
<dialog class="tide" id="nav" aria-labelledby="nav-title"><form class="tide-body" method="dialog">
  <h2 id="nav-title">Endless</h2>
  <div><nav class="big-nav" ${L('Site', '网站')}>
    ${nav(current, [...NAV, ...MORE])}
  </nav><div class="tide-actions"><button class="quiet" type="button" data-flip-mode></button><button class="quiet" value="">${T('Close', '关闭')}</button></div></div>
</form></dialog>`;
const footer = (current) => `<footer class="foot grid">
  <nav ${L('Every page', '全部页面')}>${nav(current, [...NAV, ...MORE])}
    <a href="https://github.com/Aoody743/endless-components">GitHub</a></nav>
  <p class="soft">${T('Made by Aoody, who also took the photos. The fonts use the SIL Open Font License. NeoX is copyright <a href="https://xacademy.cc">X&nbsp;Academy</a> and is not included.', 'Aoody 制作，照片也是 Aoody 拍的。字体使用 SIL 开源字体许可证。NeoX 版权归 <a href="https://xacademy.cc">X&nbsp;Academy</a> 所有，这里不包含它的文件。')}</p>
</footer>`;

export function page({ path, title, desc, body, current = path, cls = '' }) {
  const root = '../'.repeat(path.split('/').length - 1);
  const [en, zh] = title.map((t) => (path === 'index.html' ? t : `${t} | Endless`));
  return `<!DOCTYPE html>
<html lang="en" data-lang="en" data-type="sea" data-color="deep" data-button="water">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${en}</title>
<meta name="description" content="${desc[0]}">
<meta property="og:title" content="${en}">
<meta property="og:description" content="${desc[0]}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%230b5f73' d='M0 0h32v32H0z'/%3E%3Cpath fill='none' stroke='%23fff' stroke-width='3' d='M0 13h6c4 0 4 8 8 8h4c4 0 4-8 8-8h6'/%3E%3C/svg%3E">
<script src="{root}assets/look.js"></script>
<link rel="stylesheet" href="{root}assets/endless.css">
<link rel="stylesheet" href="{root}assets/fonts.css">
</head>
<body class="${cls}" data-title-en="${en}" data-title-zh="${zh}">
<a class="skip" href="#main">${T('Skip to the page', '跳到正文')}</a>
${header(current)}
<main id="main">
${body}
</main>
${footer(current)}
<script src="{root}assets/endless.js"></script>
</body>
</html>
`.replaceAll('{root}', root);
}

/* ---------- Home ---------- */
const act = (cls, a, b, c, attrs = 'type="button" data-try') => `<button class="action${cls}" ${attrs}><span>${T(...a)}</span><span class="busy" aria-hidden="true">${T(...b)}</span><span class="done" aria-hidden="true">${T(...c)}</span></button>`;
/* One line that turns into the components. Each piece starts and ends on the same level, so they join. */
const LINE = [
  ['search', 110, 150, 'M110 210H262L207.4 155.4A50 50 0 1 0 136.6 84.6A50 50 0 1 0 207.4 155.4L262 210'],
  ['tick', 330, 100, 'M330 210V130H410V210H330H410', '<path class="mark" pathLength="1" d="M346 168L367 193L426 108"/>'],
  ['ruler', 500, 180, 'M500 210' + Array.from({ length: 13 }, (_, i) => `H${500 + i * 15}v-${i % 4 ? 14 : 30}V210`).join(''), '<path class="mark" pathLength="1" d="M605 210V146"/>'],
  ['tabs', 760, 132, 'M760 210c16 0 18 28 36 28h60c18 0 20-28 36-28'],
  ['window', 970, 170, 'M970 210V78H1140V210H970H1140', '<path class="mark" pathLength="1" d="M992 112H1078"/><path class="mark block" d="M992 164h52v20h-52z"/>'],
  ['button', 1214, 226, 'M1214 210c23 0 34-24 57-24s34 24 57 24s34-24 57-24s34 24 57 24'],
];
const oneLine = () => {
  let d = 'M0 210';
  for (const [, from, , p] of LINE) { d += `H${from}` + p.replace(/^M\S+ 210/, ''); }
  const name = (id) => COMPONENTS.find((c) => c.id === id).name;
  return `<nav class="one-line" ${L('Components drawn from one line', '一条线画出的组件')}><div>
  <svg viewBox="0 50 1440 240" aria-hidden="true"><path class="ink" pathLength="1" d="${d}"/>${LINE.map(([id, , , p, more = '']) => `<g data-part="${id}">${more}<path class="over" pathLength="1" d="${p}"/></g>`).join('')}</svg>
  ${LINE.map(([id, from, wide]) => `<a href="components/${id}.html" data-of="${id}" style="left:${(from / 14.4).toFixed(2)}%;width:${(wide / 14.4).toFixed(2)}%"><span>${T(name(id))}</span></a>`).join('\n  ')}
</div></nav>`;
};
const next = (href, title, text) => `<li><a class="grid" href="${href}"><h2>${T(title)}</h2><p>${T(text)}</p></a></li>`;
export const home = () => {
  resetIds();
  return page({
    path: 'index.html', cls: 'home', title: ['Endless: a design system for your AI', 'Endless：给 AI 用的设计系统'],
    desc: ['Components, styles and design rules your AI can follow, made for English and Chinese together.'],
    body: `<section class="hero">
  <div class="grid"><h1>${T('Everything starts with a line.', '一切从一条线开始。')}</h1>
  <p class="lede">${T(`Endless is a design system for your AI: ${COMPONENTS.length} components and six styles, in English and Chinese.`, `Endless 是给 AI 用的设计系统：${COMPONENTS.length} 个组件，六种风格，中文英文都有。`)}</p>
  <p class="do"><a class="action" href="styles.html"><span>${T('Choose a style', '选一种风格')}</span></a><a class="quiet" href="components/index.html">${T('See the components', '看看组件')}</a></p></div>
  ${oneLine()}
</section>

<section class="try-on" aria-labelledby="try-title">
  <div class="grid"><h2 id="try-title">${T('One page, six ways', '同一个页面，六种样子')}</h2>${styleLine('try', 'warm')}</div>
  <div class="worn" id="worn" data-color="sand" data-type="letter"><div class="grid">
    <div class="says"><h3>${T('Lunch by the water', '去水边吃午饭')}</h3><p class="read">${T('The first Sunday in May. Bring someone, and something to share.', '五月的第一个星期日。带一个人来，再带一样能分着吃的。')}</p></div>
    <div class="asks"><div class="field"><label class="field-label" for="guest">${T('Your name', '你的名字')}</label><input class="write" id="guest" type="text" autocomplete="off"></div>${act('', ['I’ll be there', '我会到'], ['Sending', '发送中'], ['See you there', '到时候见'], 'type="button" data-try data-button="seal"')}</div>
  </div></div>
  <p class="grid"><a class="quiet" href="styles.html" id="use-worn">${T('Use this style', '用这种风格')}</a></p>
</section>

<section class="wish" aria-labelledby="wish-title"><div class="grid">
  <h2 id="wish-title">${T('None of these? Say what you want.', '都不是？那就说说你想要的。')}</h2>
  <form id="wish" novalidate><div class="field"><label class="field-label" for="wish-feel">${T('It should feel like', '感觉要像')}</label><input class="write" id="wish-feel" type="text" autocomplete="off" ${LIVE.hold('a bookshop on a rainy day', '下雨天的书店')}></div>
  <button class="action" type="submit"><span>${T('Copy for my AI', '复制给 AI')}</span><span class="done" aria-hidden="true">${T('Copied', '已复制')}</span></button></form>
  <p class="soft">${T('Your AI gets your words with our nine design principles, and shows you three directions before it builds.', 'AI 会收到你的话，加上我们的九条设计原则，先给你看三个方向，再动手做。')}</p>
</div></section>

<ul class="ways">
  ${next('components/index.html', [`${COMPONENTS.length} components that really work`, `${COMPONENTS.length} 个真正能用的组件`], ['Buttons, dates, tables and windows. None of them drawn by the browser.', '按钮、日期、表格、窗口，没有一个是浏览器自带的。'])}
  ${next('fonts.html', ['English and 中文, side by side', '中文和 English，放在一起'], ['Five font sets, each measured until the two languages match.', '五套字体，每一套都量过，配到两种文字一致。'])}
  ${next('principles.html', ['Nine rules worth keeping', '九条值得留着的规则'], ['They work with any style, including yours.', '用在什么风格上都行，包括你自己的。'])}
</ul>` });
};

/* ---------- Components ---------- */
const side = (id) => `<nav class="side" ${L('Components', '组件')}>${GROUPS.map(([g, a, b]) => `<h2>${T(a, b)}</h2><ul>${COMPONENTS.filter((c) => c.group === g).map((c) => `<li><a href="${c.id}.html"${c.id === id ? ' aria-current="page"' : ''}>${T(c.name)}</a></li>`).join('')}</ul>`).join('')}</nav>`;
const askDialog = () => COMPONENTS.find((c) => c.id === 'window').examples[0].x(LIVE).match(/<dialog[\s\S]*<\/dialog>/)[0];
export const componentIndex = () => {
  resetIds();
  return page({
    path: 'components/index.html', title: ['Components', '组件'], desc: ['Every Endless component, live.'],
    body: `<div class="grid head"><h1>${T('Components', '组件')}</h1><p class="lede">${T('Everything here works. Press it, type in it, open it.', '这里的每一个都是真的，可以按、可以写、可以打开。')}</p></div>
<div class="grid finder"><div class="search" data-search="every">${lens}<input type="search" autocomplete="off" ${L('Search components', '搜索组件')} ${LIVE.hold('Search components', '搜索组件')}></div></div>
<div id="every">${GROUPS.map(([g, a, b]) => `<section class="grid shelf-of"><h2>${T(a, b)}</h2><div class="rows">${COMPONENTS.filter((c) => c.group === g).map((c) => `<div class="row" data-find="${FIND[c.id]}"><div class="what" data-find-in><h3><a href="${c.id}.html">${T(c.name)}</a></h3><p>${T(c.say)}</p></div><div class="try" data-menu-safe>${(c.mini || c.examples[0].x)(LIVE)}</div></div>`).join('')}</div></section>`).join('')}</div>
<div class="nothing grid" data-nothing-for="every" hidden><div class="missing"><h2>${T('No “<span data-query></span>” yet', '还没有“<span data-query></span>”')}</h2>
<p>${T('Your AI can make it with our rules, so it matches the rest.', '可以让你的 AI 照我们的规则做一个，和其他组件一致。')}</p>
<div class="do"><button class="action" type="button" data-ask-missing><span>${T('Copy the request', '复制这个请求')}</span><span class="done" aria-hidden="true">${T('Copied', '已复制')}</span></button><button class="quiet" type="button" data-clear>${T(`Show all ${COMPONENTS.length}`, `显示全部 ${COMPONENTS.length} 个`)}</button></div></div></div>
${askDialog()}` });
};
const byId = (id) => COMPONENTS.find((c) => c.id === id);
export const componentPage = (c, i) => {
  resetIds();
  const before = COMPONENTS[i - 1], after = COMPONENTS[i + 1];
  const request = (z) => [z ? `请使用 Endless。先读 AGENTS.md 和 docs/${c.doc}.md。` : `Use Endless. Read AGENTS.md and docs/${c.doc}.md first.`, c.ai[z], z ? '所有文字都写中文和英文两份。' : 'Write every text in English and in Chinese.'].join('\n');
  const source = c.examples.filter((e) => e.only !== 'js');
  const views = [
    [['For your AI', '交给 AI'], words(request(0), request(1)) + `<p class="soft">${T('Fill in the gaps between ⟨ ⟩ before you send it.', '发出去之前，把 ⟨ ⟩ 里的空填上。')}</p>`],
    ...(source.length ? [['HTML', source.map((e) => (e.title ? `<h3>${T(e.title)}</h3>` : '') + code('html', e.x)).join('')]] : []),
    ...(c.js ? [['JavaScript', code('js', c.js)]] : []),
  ];
  return page({
    path: `components/${c.id}.html`, current: 'components/index.html', title: c.name, desc: [c.say[0]],
    body: `<div class="grid with-side">
${side(c.id)}
<article class="sheet">
  <p class="back"><a href="index.html">${T('All components', '全部组件')}</a></p>
  <h1>${T(c.name)}</h1>
  <p class="lede">${T(c.say)}</p>
  <div class="wear-it"><span class="soft">${T('See it in', '换个风格看')}</span>${styleLine('s-style')}</div>
  ${c.examples.map((e) => `${e.title ? `<h2>${T(e.title)}</h2>` : ''}<div class="stage${e.stack ? ' stack' : ''}">${e.x(LIVE)}</div>`).join('\n  ')}
  <section class="take" data-tabs>
    <div class="tabs" ${L('How to use it', '怎么用')}>${views.map(([n]) => `<button>${Array.isArray(n) ? T(n) : n}</button>`).join('')}</div>
    ${views.map(([, v], n) => `<div${n ? ' hidden' : ''}>${v}</div>`).join('\n    ')}
  </section>
  <section class="two">
    <div><h2>${T('Use it for', '适合')}</h2><ul class="lines">${c.use.map((u) => `<li>${T(u)}</li>`).join('')}</ul></div>
    <div><h2>${T('Use something else for', '不适合')}</h2><ul class="lines">${c.not.map(([a, b, to]) => `<li>${T(a, b)}${to ? ` <a href="${to}.html">${T(byId(to).name)}</a>` : ''}</li>`).join('')}</ul></div>
  </section>
  ${c.keys.length ? `<section class="keys"><h2>${T('With the keyboard', '用键盘')}</h2><dl>${c.keys.map((k) => `<div><dt>${T(k[0], k[1])}</dt><dd>${T(k[2], k[3])}</dd></div>`).join('')}</dl></section>` : ''}
  <p class="soft files">${T(`Styles are in <code>${FILE[c.files]}</code>. The full rules are in <code>docs/${c.doc}.md</code>.`, `样式在 <code>${FILE[c.files]}</code>，完整规则在 <code>docs/${c.doc}.md</code>。`)}</p>
  <nav class="next" ${L('Other components', '其他组件')}>${before ? `<a href="${before.id}.html"><small>${T('Before', '上一个')}</small>${T(before.name)}</a>` : '<span></span>'}${after ? `<a href="${after.id}.html"><small>${T('Next', '下一个')}</small>${T(after.name)}</a>` : `<a href="../styles.html"><small>${T('Next', '下一步')}</small>${T('Styles', '风格')}</a>`}</nav>
</article>
</div>` });
};

/* ---------- Make your own ---------- */
const lookList = (key, items, draw) => `<fieldset class="looks looks-${key}" ${L(...{ style: ['Style', '风格'], color: ['Color', '颜色'], type: ['Font', '字体'], button: ['Button', '按钮'] }[key])}>${items.map((o) => `<label><input type="radio" name="m-${key}" value="${o.id}">${draw(o)}</label>`).join('')}</fieldset>`;
const colorHalf = (id, mode) => `<i class="${mode}" data-color="${id}"><b></b><u></u></i>`;
export const styles = () => {
  resetIds();
  const tiny = (id) => `<span class="action small" data-button="${id}" aria-hidden="true"><span>${T('Save', '保存')}</span></span>`;
  return page({
    path: 'styles.html', cls: 'make', title: ['Styles', '风格'], desc: ['Choose a style, or mix colors, fonts and a button, and copy it for your AI.'],
    body: `<div class="grid bench">
<div class="tray">
  <h1>${T('Choose a style', '选一种风格')}</h1>
  <div data-tabs class="choosing">
    <div class="tabs" ${L('What to choose', '选什么')}><button>${T('Style', '风格')}</button><button>${T('Color', '颜色')}</button><button>${T('Font', '字体')}</button><button>${T('Button', '按钮')}</button></div>
    <div>${lookList('style', STYLES, (o) => `<span class="pair" aria-hidden="true">${colorHalf(o.look[0], 'light')}${colorHalf(o.look[0], 'dark')}</span><span class="name" data-type="${o.look[1]}"><span>${T(o.name)}</span></span><small>${T(o.good)}</small>`)}<p class="else"><a href="your-style.html">${T('Something else: describe your own', '想要别的？说说你自己的')}</a></p></div>
    <div hidden>${lookList('color', COLORS, (o) => `<span class="pair" aria-hidden="true">${colorHalf(o.id, 'light')}${colorHalf(o.id, 'dark')}</span><span class="name"><span>${T(o.name)}</span></span><small>${T(o.good)}</small>`)}</div>
    <div hidden>${lookList('type', FONTS, (o) => `<span class="name" data-type="${o.id}"><span>${T(o.name)}</span></span><span class="taste" data-type="${o.id}" aria-hidden="true"><span lang="en">Quiet</span> <span lang="zh-Hans">安静</span></span><small>${T(o.good)}</small>`)}</div>
    <div hidden>${lookList('button', BUTTONS, (o) => `<span class="name"><span>${T(o.name)}</span></span>${tiny(o.id)}<small>${T(o.note)}</small>`)}</div>
  </div>
  <p class="tray-actions"><button class="action small" type="button" data-copy-look><span>${T('Copy for my AI', '复制给 AI')}</span><span class="done" aria-hidden="true">${T('Copied', '已复制')}</span></button><button class="quiet" type="button" id="shuffle">${T('Surprise me', '随便来一套')}</button></p>
</div>
<div class="scene" data-scene>
  <div class="scene-top"><fieldset data-choices class="choices" ${L('See it on', '看看用在哪')}><label><input type="radio" name="scene" value="read" checked><span>${T('An article', '一篇文章')}</span></label><label><input type="radio" name="scene" value="use"><span>${T('A tool', '一个工具')}</span></label><label><input type="radio" name="scene" value="join"><span>${T('An event', '一次活动')}</span></label></fieldset></div>
  <article data-is="read">
    <h2>${T('What the coral keeps', '珊瑚留下的东西')}</h2>
    <p class="read">${T('You hear the wreck before you understand it. Bubbles catch under the steel, roll along the ribs and let go somewhere behind you.', '先听见它，然后才看懂它。气泡被钢板接住，沿着船肋一路滚过去，在身后某个地方松开。')}</p>
    <figure class="plate"><img src="img/hatch.jpg" width="1000" height="700" ${LIVE.alt('An oval hatch in a wreck, with pink coral along its edge', '沉船上的椭圆形舱口，边缘长着粉色的珊瑚')}><figcaption>${T('The hatch at 14 m. The pink is alive; the paint is long gone.', '14 米处的舱口。粉色的是活的，油漆早就没有了。')}</figcaption></figure>
    <p class="read">${T('Nobody rushes down here. It isn’t discipline; the water simply won’t allow it.', '在这里没有人着急。不是因为自律，是水不允许。')}</p>
    <p class="do">${act('', ['Keep this for later', '留着以后读'], ['Saving', '保存中'], ['Kept', '已留下'])}<button class="quiet" type="button">${T('Next story', '下一篇')}</button></p>
  </article>
  <article data-is="use" hidden>
    <h2>${T('Tanks on the boat', '船上的气瓶')}</h2>
    <p class="message" data-tone="warn"><strong>${T('One is low', '有一个不够')}</strong><span>${T('Fill number 7 before two o’clock.', '两点前把 7 号充满。')}</span></p>
    <table class="table" id="tanks" data-sort><thead><tr><th scope="col" aria-sort="ascending"><button type="button">${T('Tank', '气瓶')}</button></th><th scope="col"><button type="button">${T('Filled', '充气时间')}</button></th><th scope="col" data-first="descending"><button type="button">${T('Pressure', '压力')}</button></th></tr></thead><tbody>${[[4, '08:20', 200], [5, '08:35', 195], [7, '07:10', 60], [9, '08:50', 205]].map(([n, t, p]) => `<tr><td class="main" data-value="${n}">${T(`Number ${n}`, `${n} 号`)}</td><td class="soft">${t}</td><td class="plumb" style="--v:${p / 220}" data-value="${p}">${p}&nbsp;bar</td></tr>`).join('')}</tbody></table>
    <div class="ruler" data-ruler data-min="0" data-max="220" data-step="5" data-minor="5" data-major="50"><label class="field-label" for="bar">${T('Fill to', '充到')}</label><p class="ruler-value"><input id="bar" type="text" inputmode="numeric" autocomplete="off" value="200"><span>bar</span></p></div>
    <p class="do">${act('', ['Start filling', '开始充气'], ['Filling', '充气中'], ['Full', '已充满'])}<button class="quiet" type="button">${T('Skip this one', '跳过这个')}</button></p>
  </article>
  <article data-is="join" hidden>
    <h2>${T('Beach day, bring gloves', '海滩日，带上手套')}</h2>
    <dl class="facts"><div><dt>${T('Day', '日期')}</dt><dd>${T('Sat 16 May', '5月16日，周六')}</dd></div><div><dt>${T('Start', '开始')}</dt><dd>9:00</dd></div><div><dt>${T('Going', '已报名')}</dt><dd>23</dd></div></dl>
    <div class="field"><label class="field-label" for="who">${T('Your name', '你的名字')}</label><input class="write" id="who" type="text" autocomplete="off" ${LIVE.hold('What people call you', '大家怎么叫你')}></div>
    <div class="field" data-pick><span class="field-label">${T('How you’ll get there', '怎么过去')}</span><input type="hidden" name="m-way" value="bus"><ul><li data-value="bus"><span class="name">${T('With us, by bus', '跟我们坐车')}</span><span class="note">${T('Leaves at 8:15', '8:15 出发')}</span></li><li data-value="own"><span class="name">${T('On my own', '自己去')}</span><span class="note">${T('Meet at the steps', '台阶那里见')}</span></li></ul></div>
    <div class="ticks"><label class="tick"><input type="checkbox" checked><span>${T('Stay for noodles after', '结束后一起吃面')}</span></label><label class="tick"><input type="checkbox"><span>${T('I need gloves', '我没有手套')}</span></label></div>
    <p class="do">${act('', ['Count me in', '算我一个'], ['Signing up', '报名中'], ['You’re in', '报名成功'])}</p>
  </article>
</div>
</div>
<section class="grid result" id="copy" aria-labelledby="result-title">
  <h2 id="result-title">${T('Take it with you', '带走这一套')}</h2>
  <div class="body" data-tabs><div class="tabs" ${L('Result', '结果')}><button>${T('For your AI', '交给 AI')}</button><button>HTML</button></div><div>${words(undefined, undefined, 'look-prompt')}</div><div hidden>${words(undefined, undefined, 'look-html').replace(' words', '')}</div></div>
</section>` });
};

/* ---------- Colors ---------- */
export const colors = (hex) => {
  resetIds();
  const strip = `<div class="strip" aria-hidden="true">${['accent', 'text', 'muted', 'line-strong', 'selection', 'surface', 'good', 'warn', 'danger'].map((c) => `<i style="background:var(--${c})"></i>`).join('')}</div>`;
  return page({
    path: 'colors.html', title: ['Colors', '颜色'], desc: ['Six color sets, each drawn for light and for dark.'],
    body: `<div class="grid head"><h1>${T('Colors', '颜色')}</h1><p class="lede">${T('Each set comes from a real place and is drawn twice: once in daylight, once at night.', '每一套都取自真实的地方，画了两遍：一遍白天，一遍夜里。')}</p></div>
<ul class="palettes">${COLORS.map((c) => `<li><div class="half light" data-color="${c.id}"><h2>${T(c.name)}</h2><p>${T(c.note)}</p>${act(' small', ['Save dive', '保存记录'], ['Saving', '保存中'], ['Saved', '已保存'])}${strip}</div><div class="half dark" data-color="${c.id}"><p class="other"><span class="t" lang="en"><span lang="zh-Hans">${c.name[1]}</span></span><span class="t" lang="zh-Hans"><span lang="en">${c.name[0]}</span></span></p><p>${T('Good for:', '适合：')} ${T(c.good)}</p><button class="quiet" type="button" data-use="color:${c.id}"></button>${strip}</div></li>`).join('')}</ul>
<section class="grid tokens" aria-labelledby="tokens-title">
  <h2 id="tokens-title"><span data-look-name="color"></span></h2>
  <div class="body"><p class="intro">${T('The 13 colors in the set you are using. Press a value to copy it. In code, use the name and never the value.', '你正在用的这一套里的 13 个颜色。按一下色值就能复制。写代码时用名字，不要写色值。')}</p>
  <table class="table"><thead><tr><th scope="col">${T('For', '用在哪')}</th><th scope="col">${T('Light', '浅色')}</th><th scope="col">${T('Dark', '深色')}</th><th scope="col">${T('Name', '名字')}</th></tr></thead><tbody>${TOKENS.map(([n, a, b]) => `<tr><td class="main">${T(a, b)}</td>${['light', 'dark'].map((m) => `<td><button class="hex" type="button" data-hex="${n}:${m}"><i class="${m}" style="background:var(--${n})"></i><span></span></button></td>`).join('')}<td><code>--${n}</code></td></tr>`).join('')}</tbody></table></div>
</section>
<section class="grid ask" aria-labelledby="new-color"><h2 id="new-color">${T('A set of your own', '做一套自己的')}</h2><div class="body"><p class="intro">${T('Give your AI a place, not a color. “The harbour in January” works better than “blue”.', '给 AI 一个地方，不要给一个颜色。“一月的港口”比“蓝色”好用。')}</p>${words('Use Endless. Read docs/colors.md first.\nMake a color set called ⟨name⟩ from ⟨a real place, and the time of day⟩. It is for ⟨what the project is⟩.\nWrite all 13 colors for light and for dark, then run npm run check and fix the colors until it passes.', '请使用 Endless。先读 docs/colors.md。\n做一套叫⟨名字⟩的颜色，取自⟨一个真实的地方，和当时的时间⟩，用在⟨什么项目⟩。\n13 个颜色都要写浅色和深色，然后运行 npm run check，改到通过为止。')}</div></section>
<script type="application/json" id="hexes">${JSON.stringify(hex)}</script>` });
};

/* ---------- Fonts ---------- */
export const fonts = () => {
  resetIds();
  return page({
    path: 'fonts.html', title: ['Fonts', '字体'], desc: ['Five font sets matched across English and Chinese.'],
    body: `<div class="grid head"><h1>${T('Fonts', '字体')}</h1><p class="lede">${T('In each set the two languages have the same height and the same weight on the page, so neither looks like a guest.', '每一套里，中文和英文的高度、粗细都调到一致，放在一起谁也不像外来的。')}</p></div>
<div class="grid echo"><div class="field"><label class="field-label" for="say">${T('Try your own words, in either language', '写一句你自己的话，中文英文都行')}</label><input class="write" id="say" type="text" autocomplete="off" maxlength="60" ${LIVE.hold('A name or a title', '名字或者标题')}></div></div>
<ul class="faces">${FONTS.map((f) => `<li class="grid" data-type="${f.id}"><div class="about"><h2>${T(f.name)}</h2><p>${T(f.good)}</p><p class="soft">${T(f.made)}</p>${f.limit ? `<p class="soft">${T(f.limit)}</p>` : ''}<button class="quiet" type="button" data-use="type:${f.id}"></button></div>
<div class="show"><p class="big" lang="en" data-echo="en">It’s quiet at 14.2&nbsp;m</p><p class="big" lang="zh-Hans" data-echo="zh">水下14.2米很安静</p><div class="both"><p class="read" lang="en">Bubbles catch under the steel, roll along the ribs and let go somewhere behind you. My guide wrote “<span lang="zh-Hans">沉船</span>” on her slate.</p><p class="read" lang="zh-Hans">气泡被钢板接住，沿着船肋一路滚过去，在身后某个地方松开。向导在写字板上写了“<span lang="en">wreck</span>”。</p></div></div></li>`).join('')}</ul>
<section class="grid ask" aria-labelledby="new-font"><h2 id="new-font">${T('Matching a pair of your own', '自己配一对')}</h2><div class="body"><p class="intro">${T('Bigger is not the same as matched. The set measures both languages and scales the English until the two agree.', '看着一样大，不等于配好了。每一套都量过两种文字，再把英文缩放到和中文一致。')}</p>${words('Use Endless. Read docs/type.md first.\nMake a font set called ⟨name⟩ for ⟨what the project is⟩ with ⟨English font⟩ and ⟨Chinese font⟩.\nCheck both licenses before you copy any file. Measure the two fonts, set size-adjust, and show me a line and a paragraph in both languages.', '请使用 Endless。先读 docs/type.md。\n做一套叫⟨名字⟩的字体，用在⟨什么项目⟩，英文用⟨字体⟩，中文用⟨字体⟩。\n复制文件之前先查两边的授权。量好两种字体，设好 size-adjust，再各给我看一行标题和一段正文。')}</div></section>` });
};

/* ---------- Your own style ---------- */
const line = (id, label, hold) => `<div class="field"><label class="field-label" for="${id}">${T(label)}</label><input class="write" id="${id}" type="text" autocomplete="off" ${LIVE.hold(...hold)}></div>`;
export const yourStyle = () => {
  resetIds();
  const rows = [['145.500', ['The ridge', '山脊上'], ['Clear, a little wind', '清楚，有点风声'], 59], ['438.500', ['By the river', '河边'], ['Only half of it', '只听到一半'], 33], ['7.050', ['Far north', '很远的北边'], ['Faint, then gone', '很弱，后来没了'], 21]];
  return page({
    path: 'your-style.html', title: ['Your own style', '你自己的风格'], desc: ['Describe the style you want and hand it to your AI with nine design principles.'],
    body: `<div class="grid head"><h1>${T('Your own style', '你自己的风格')}</h1><p class="lede">${T('It doesn’t have to look like ours. Say what you want, and your AI gets it together with our design principles.', '不一定要像我们的。说说你想要什么，AI 会连同我们的设计原则一起收到。')}</p></div>
<section class="grid request" ${L('Your request', '你的要求')}>
  <form id="brief" novalidate>
    ${line('b-who', ['What it is, and who it is for', '做什么的，给谁用'], ['a choir sharing recordings', '合唱团，分享录音'])}
    ${line('b-feel', ['It should feel like', '感觉要像'], ['a bookshop on a rainy day', '下雨天的书店'])}
    ${line('b-like', ['Something you love the look of', '你觉得好看的东西'], ['old train tickets', '旧火车票'])}
    ${line('b-no', ['Something you don’t want', '你不想要的'], ['anything cute', '可爱的东西'])}
    <label class="tick"><input type="checkbox" id="b-use" checked><span>${T('Build it with Endless components', '用 Endless 的组件来做')}</span></label>
    <button class="action" type="submit"><span>${T('Copy for my AI', '复制给 AI')}</span><span class="done" aria-hidden="true">${T('Copied', '已复制')}</span></button>
  </form>
  <div class="gets">${words(undefined, undefined, 'brief-prompt')}</div>
</section>
<section class="example" data-theme="radio" data-type="neox" aria-labelledby="radio-title"><div class="scale" aria-hidden="true"></div><div class="grid">
  <div class="about"><h2 id="radio-title">${T('Radio club', '无线电社')}</h2><p class="read">${T('An example of a style made for one project: a club that logs contacts late at night. The tuning scale along the top is its one idea.', '专门给一个项目做的风格：一个常在深夜记录通联的社团。顶上那条调谐刻度，就是它独有的想法。')}</p><button class="quiet" type="button" data-use="color:radio"></button></div>
  <div class="show"><table class="table" id="heard" data-sort><thead><tr><th scope="col" aria-sort="descending" data-first="descending"><button type="button">${T('Frequency', '频率')}</button></th><th scope="col"><button type="button">${T('From', '来自')}</button></th><th scope="col"><button type="button">${T('Heard', '收听情况')}</button></th></tr></thead><tbody>${rows.map(([f, s, h, v]) => `<tr><td class="main" data-value="${f}">${f}</td><td>${T(s)}</td><td class="plumb" style="--v:${v / 60}">${T(h)}</td></tr>`).join('')}</tbody></table>${act(' small', ['Log a contact', '记一次通联'], ['Logging', '记录中'], ['Logged', '已记录'], 'type="button" data-try data-button="gauge"')}</div>
</div></section>
` });
};

/* ---------- Principles ---------- */
export const principles = () => {
  resetIds();
  return page({
    path: 'principles.html', title: ['Principles', '原则'], desc: ['Nine design principles your AI can follow in any style.'],
    body: `<div class="grid head"><h1>${T('Nine principles', '九条原则')}</h1><p class="lede">${T('They work with any style. Paste them into a project and your AI has something better to follow than habit.', '用在什么风格上都行。放进项目里，AI 就不会只照着习惯做。')}</p><p class="do"><button class="action" type="button" data-copy-principles><span>${T('Copy all nine', '复制这九条')}</span><span class="done" aria-hidden="true">${T('Copied', '已复制')}</span></button></p></div>
<ul class="rules">${PRINCIPLES.map(([a, b]) => `<li class="grid"><h2>${T(a)}</h2><p class="read">${T(b)}</p></li>`).join('')}</ul>` });
};
