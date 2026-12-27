// Every component on the website. An example is a function of x, so the live version and the code come from one place.
import { svg, lens } from './kit.mjs';

export const GROUPS = [
  ['do', 'Do something', '做一件事'], ['enter', 'Fill something in', '填写'], ['show', 'Show something', '展示'], ['answer', 'Answer and ask', '回应和询问'],
];
const live = (x, s) => (x.lang === 'live' ? s : '');
const action = (x, cls, a, b, c, more = '') => `<button class="action${cls}" type="button"${live(x, ' data-try')}${more}>
  <span>${x.T(...a)}</span>
  <span class="busy" aria-hidden="true">${x.T(...b)}</span>
  <span class="done" aria-hidden="true">${x.T(...c)}</span>
</button>`;
const option = (x, v, a, n) => `    <li data-value="${v}"><span class="name">${x.T(...a)}</span><span class="note">${x.T(...n)}</span></li>`;
const ONOFF = (x) => `<span class="state" aria-hidden="true"><span class="on">${x.T('On', '开')}</span><span class="off">${x.T('Off', '关')}</span></span>`;
const row = (x, name, date, m) => `    <tr><td class="main">${x.T(...name)}</td><td class="soft" data-value="${date}">${date.replaceAll('-', '.')}</td><td class="plumb" style="--v:${m / 20}" data-value="${m}">${m.toFixed(1)}&nbsp;m</td></tr>`;
const table = (x, id) => `<table class="table" id="${id}" data-sort>
  <thead><tr>
    <th scope="col"><button type="button">${x.T('Place', '地点')}</button></th>
    <th scope="col" aria-sort="descending" data-first="descending"><button type="button">${x.T('Date', '日期')}</button></th>
    <th scope="col" data-first="descending"><button type="button">${x.T('Depth', '深度')}</button></th>
  </tr></thead>
  <tbody>
${row(x, ['The wreck', '沉船'], '2026-07-27', 14.2)}
${row(x, ['Coral garden, late light', '傍晚的珊瑚花园'], '2026-07-26', 9.6)}
${row(x, ['The wall at slack tide', '平潮时的崖壁'], '2026-04-12', 17.5)}
${row(x, ['House reef, before breakfast', '早饭前的家门口礁石'], '2026-04-11', 11.3)}
  </tbody>
</table>`;

export const COMPONENTS = [
{ id: 'button', group: 'do', name: ['Main button', '主按钮'], doc: 'controls', files: 'buttons',
  say: ['The one thing a person came to do. Its own words say when it is working and when it is done.', '这个页面上最该按的那一个。进行中还是已完成，按钮上的字自己会说。'],
  mini: (x) => action(x, ' small', ['Save dive', '保存记录'], ['Saving', '保存中'], ['Saved', '已保存']),
  examples: [
    { x: (x) => action(x, '', ['Send invitation', '寄出请柬'], ['Sending', '寄送中'], ['Sent', '已寄出']) },
    { title: ['Smaller, deleting, unavailable', '小号、删除、不可用'], x: (x) => `${action(x, ' small', ['Add photo', '添加照片'], ['Adding', '添加中'], ['Added', '已添加'])}
${action(x, ' small danger', ['Delete album', '删除相册'], ['Deleting', '删除中'], ['Deleted', '已删除'])}
<button class="action small" type="button" disabled><span>${x.T('Add photo', '添加照片')}</span></button>` },
  ],
  js: (x) => `Endless.busy(button);          // ${x.T('shows the second label', '显示第二段文字')}
await send();
Endless.busy(button, false);
Endless.done(button);          // ${x.T('shows the third label for two seconds', '第三段文字显示两秒')}`,
  use: [['The main step in a view, once', '一个页面里最主要的一步，只放一个']],
  not: [['Any second button', '第二个按钮', 'quiet'], ['Going to another page: use a plain link', '去别的页面：用普通链接']],
  keys: [['Enter or Space', '回车或空格', 'Press it', '按下']],
  ai: ['Add a main button that says ⟨what it does⟩. Use .action with three labels: at rest, working and done. There may be only one in this view.', '加一个主按钮，写“⟨做什么⟩”。用 .action，写好三段文字：平时、进行中、完成。这个页面只能有一个。'] },

{ id: 'quiet', group: 'do', name: ['Quiet and icon buttons', '次要按钮和图标按钮'], doc: 'controls', files: 'buttons',
  say: ['Every other button. Words with a line under them, or a mark everyone knows.', '其他所有按钮。带一条线的字，或者人人都认得的图标。'],
  mini: (x) => `<button class="quiet" type="button">${x.T('Start over', '重新填写')}</button><button class="icon" type="button" ${x.label('Edit', '编辑')}>${svg('edit')}</button>`,
  examples: [{ x: (x) => `<button class="quiet" type="button">${x.T('Start over', '重新填写')}</button>
<button class="quiet small" type="button">${x.T('Show all', '显示全部')}</button>
<button class="quiet danger" type="button">${x.T('Delete', '删除')}</button>
<button class="quiet" type="button" disabled>${x.T('Undo', '撤销')}</button>` },
    { title: ['Icons', '图标'], x: (x) => [['add', 'Add', '添加'], ['search', 'Search', '搜索'], ['edit', 'Edit', '编辑'], ['close', 'Close', '关闭']].map(([i, a, b]) => `<button class="icon" type="button" ${x.label(a, b)}>
  ${svg(i)}
</button>`).join('\n') }],
  use: [['Steps beside the main one: cancel, undo, show all', '主按钮旁边的操作：取消、撤销、显示全部'], ['Icons for add, search, edit, close and more', '图标只用在添加、搜索、编辑、关闭、更多']],
  not: [['The main step', '最主要的一步', 'button'], ['Several actions on one item', '对一样东西的好几个操作', 'menu']],
  keys: [['Enter or Space', '回车或空格', 'Press it', '按下']],
  ai: ['Add a button for ⟨what it does⟩. Use .quiet with words. Use .icon only for add, search, edit, close or more, and give it an aria-label.', '加一个按钮用来⟨做什么⟩。用带文字的 .quiet。只有添加、搜索、编辑、关闭、更多才用 .icon，并写好 aria-label。'] },

{ id: 'menu', group: 'do', name: ['Menu', '菜单'], doc: 'parts', files: 'parts',
  say: ['Things to do with one item. Deleting comes last, under a dark line.', '对一样东西能做的事。删除放在最后，上面有一条深线。'],
  examples: [{ x: (x) => `<span class="menu-of" data-menu>
  <button class="icon" type="button" ${x.label('Actions for this photo', '这张照片的操作')}>${svg('more')}</button>
  <ul>
    <li><button value="rename"><span>${x.T('Rename', '改名')}</span></button></li>
    <li><button value="copy"><span>${x.T('Copy link', '复制链接')}</span></button></li>
    <li><button value="move"><span>${x.T('Move to album', '移到相册')}</span></button></li>
    <li><button value="delete" class="danger"><span>${x.T('Delete', '删除')}</span></button></li>
  </ul>
</span>` }],
  js: (x) => `menu.addEventListener('choose', (e) => {
  if (e.detail === 'delete') remove(photo);   // ${x.T('the value of the button', '按钮上的 value')}
});`,
  use: [['Two to six actions on one row, photo or person', '对一行、一张照片或一个人的两到六个操作']],
  not: [['Choosing a value for a form', '在表单里选一个值', 'list'], ['One single action', '只有一个操作', 'quiet']],
  keys: [['Up and Down', '上下方向键', 'Move', '移动'], ['Home and End', 'Home 和 End', 'First and last', '第一个和最后一个'], ['A letter', '字母', 'Jump to an item', '跳到对应的一项'], ['Escape', 'Esc', 'Close', '关闭']],
  ai: ['Add a menu to each ⟨item⟩ with ⟨actions⟩. Use data-menu, put deleting last with class danger, and listen for the choose event.', '给每个⟨东西⟩加一个菜单，里面有⟨哪些操作⟩。用 data-menu，删除放最后并加 danger，监听 choose 事件。'] },

{ id: 'field', group: 'enter', name: ['Text field', '文字输入'], doc: 'controls', files: 'controls',
  say: ['A line to write on. What a person writes is larger than the label.', '一条可以写字的线。写下的字比标签大。'],
  examples: [{ x: (x) => `<div class="field">
  <label class="field-label" for="guest">${x.T('Who is it for?', '写给谁？')}</label>
  <input class="write" id="guest" type="text" autocomplete="off" ${x.hold('Their name', '对方的名字')}>
</div>` },
    { title: ['When something is wrong', '填错的时候'], x: (x) => `<div class="field">
  <label class="field-label" for="mail">${x.T('Email', '邮箱')}</label>
  <input class="write" id="mail" type="text" inputmode="email" autocomplete="off" value="lin@example" aria-invalid="true" aria-describedby="mail-hint">
  <p class="hint" id="mail-hint" data-tone="danger">${x.T('Add the ending, such as .com.', '补上结尾，比如 .com。')}</p>
</div>` }],
  use: [['Names, titles, short answers', '名字、标题、简短的回答']],
  not: [['An amount in a known range', '有范围的数字', 'ruler'], ['Something with fixed answers', '答案是固定的', 'list']],
  keys: [['Tab', 'Tab', 'Move to the next field', '到下一个输入框']],
  ai: ['Add a field for ⟨what⟩. Use .field with .field-label and .write. If the answer is wrong, set aria-invalid and say how to fix it in .hint.', '加一个输入框填⟨什么⟩。用 .field、.field-label 和 .write。填错时设 aria-invalid，并在 .hint 里写清楚怎么改。'] },

{ id: 'list', group: 'enter', name: ['List', '列表选择'], doc: 'controls', files: 'controls',
  say: ['Pick one of many, with a note beside each. The arrow points to where the list will open.', '从很多里选一个，每个旁边可以有一句说明。箭头指向列表会打开的方向。'],
  examples: [{ x: (x) => `<div class="field" data-pick>
  <span class="field-label">${x.T('How you’ll get there', '怎么过去')}</span>
  <input type="hidden" name="way" value="train">
  <ul>
${option(x, 'walk', ['On foot', '走路'], ['40 min', '40 分钟'])}
${option(x, 'bike', ['By bike', '骑车'], ['15 min', '15 分钟'])}
${option(x, 'train', ['By train', '坐火车'], ['12 min, every half hour', '12 分钟，半小时一班'])}
${option(x, 'car', ['By car', '开车'], ['Parking is full by ten', '十点以后没有车位'])}
${option(x, 'boat', ['By boat', '坐船'], ['Only in summer', '只有夏天'])}
  </ul>
</div>` }],
  js: (x) => `field.addEventListener('change', (e) => {
  console.log(e.target.value);   // 'train'
});`,
  use: [['Five or more options', '五个以上的选项'], ['Options that need a note', '需要说明的选项']],
  not: [['Two to four short options', '两到四个短选项', 'choice'], ['Actions', '操作', 'menu']],
  keys: [['Up and Down', '上下方向键', 'Move', '移动'], ['First letters', '开头的字', 'Jump to an option', '跳到对应的选项'], ['Enter', '回车', 'Choose', '选定'], ['Escape', 'Esc', 'Close without changing', '关闭，不改变']],
  ai: ['Add a list to choose ⟨what⟩ from ⟨options⟩. Use data-pick, with a .note on options that need one. Never use the browser’s own list.', '加一个列表，从⟨选项⟩里选⟨什么⟩。用 data-pick，需要说明的选项加 .note。不要用浏览器自带的列表。'] },

{ id: 'choice', group: 'enter', name: ['Choice line', '一行选择'], doc: 'controls', files: 'controls',
  say: ['A few options, all in view. The line slides to the one you choose.', '几个选项都看得见，线会滑到选中的那一个。'],
  examples: [{ x: (x) => `<fieldset data-choices class="choices" ${x.label('Tea', '茶')}>
  <label><input type="radio" name="tea" value="green" checked><span>${x.T('Green', '绿茶')}</span></label>
  <label><input type="radio" name="tea" value="oolong"><span>${x.T('Oolong', '乌龙')}</span></label>
  <label><input type="radio" name="tea" value="black"><span>${x.T('Black', '红茶')}</span></label>
</fieldset>` }],
  use: [['Two to four short options', '两到四个短选项']],
  not: [['Five or more, or long names', '五个以上，或者名字很长', 'list'], ['Switching between views', '切换不同的内容', 'tabs'], ['Yes or no', '是或否', 'tick']],
  keys: [['Left and Right', '左右方向键', 'Choose the next one', '选下一个']],
  ai: ['Add a choice between ⟨two to four options⟩. Use data-choices with radio inputs.', '加一个选择：⟨两到四个选项⟩。用 data-choices 和单选输入。'] },

{ id: 'date', group: 'enter', name: ['Date', '日期'], doc: 'controls', files: 'controls',
  say: ['Our own calendar. Weeks start on Monday in Chinese and on Sunday in English.', '我们自己的日历。中文从星期一开始，英文从星期日开始。'],
  examples: [{ x: (x) => `<div class="field" data-date>
  <span class="field-label">${x.T('When do you arrive?', '哪天到？')}</span>
  <input type="hidden" name="arrive">
</div>` }],
  use: [['One day', '某一天']],
  not: [['A birthday: three short fields are quicker', '生日：三个小输入框更快', 'field'], ['A length of time', '一段时间', 'ruler']],
  keys: [['Arrows', '方向键', 'Day and week', '按天和按周移动'], ['Page Up and Page Down', 'Page Up 和 Page Down', 'Month', '按月移动'], ['Enter', '回车', 'Choose', '选定'], ['Escape', 'Esc', 'Close', '关闭']],
  ai: ['Add a date field for ⟨what⟩. Use data-date, with data-max="today" if it can’t be in the future. Never use the browser’s own date field.', '加一个日期，填⟨什么⟩。用 data-date，不能是未来的话加 data-max="today"。不要用浏览器自带的日期框。'] },

{ id: 'ruler', group: 'enter', name: ['Ruler', '刻度尺'], doc: 'controls', files: 'controls',
  say: ['A large number over a scale. Drag it, or type.', '刻度上面一个大数字。可以拖，也可以直接输入。'],
  examples: [{ x: (x) => `<div class="ruler" data-ruler data-min="0" data-max="100" data-step="1" data-minor="2" data-major="20">
  <label class="field-label" for="heat">${x.T('Water for the tea', '泡茶的水温')}</label>
  <p class="ruler-value"><input id="heat" type="text" inputmode="numeric" value="85"><span>°C</span></p>
</div>` },
    { title: ['With a limit', '有上限的时候'], x: (x) => `<div class="ruler" data-ruler data-min="0" data-max="40" data-step="0.1" data-minor="1" data-major="10" data-limit="18">
  <label class="field-label" for="deep">${x.T('Deepest point', '最大深度')}</label>
  <p class="ruler-value"><input id="deep" type="text" inputmode="decimal" value="21.5" aria-describedby="deep-hint"><span>m</span></p>
  <p class="hint" id="deep-hint" data-tone="warn">${x.T('Deeper than 18 m needs advanced training.', '超过18米需要进阶潜水资格。')}</p>
</div>` }],
  js: () => `ruler.addEventListener('ruler', (e) => {
  console.log(e.detail);   // 85
});`,
  use: [['An amount with a natural range', '有自然范围的数量']],
  not: [['Prices, phone numbers, exact counts', '价格、电话、精确的数目', 'field']],
  keys: [['Arrows', '方向键', 'One step', '一小步'], ['Up and Down in the number', '在数字里按上下', 'One tick; with Shift, one large tick', '一格；按住 Shift 是一大格']],
  ai: ['Add a ruler for ⟨amount⟩ from ⟨low⟩ to ⟨high⟩. Use data-ruler. If there is a limit, set data-limit and say why in words.', '加一个刻度尺填⟨数量⟩，从⟨最小⟩到⟨最大⟩。用 data-ruler。有上限就设 data-limit，并用文字说明原因。'] },

{ id: 'tick', group: 'enter', name: ['Tick', '勾选'], doc: 'controls', files: 'controls',
  say: ['A square and a pen mark that goes slightly past its edge.', '一个方格，和一笔稍稍出格的勾。'],
  examples: [{ x: (x) => `<label class="tick"><input type="checkbox" checked><span>${x.T('Bring a towel', '带毛巾')}</span></label>
<label class="tick"><input type="checkbox"><span>${x.T('Bring water', '带水')}</span></label>
<label class="tick"><input type="checkbox"><span>${x.T('Bring something to read', '带一本书')}</span></label>`, stack: true }],
  use: [['Lists where several can be true', '可以选好几个的清单'], ['Agreeing before saving', '保存之前的确认']],
  not: [['A setting that acts at once', '马上生效的设置', 'switch']],
  keys: [['Space', '空格', 'Tick or untick', '勾上或取消']],
  ai: ['Add tick boxes for ⟨things⟩. Use label.tick. They take effect when the form is saved.', '加几个勾选项：⟨哪些⟩。用 label.tick。保存表单时才生效。'] },

{ id: 'switch', group: 'enter', name: ['Switch', '开关'], doc: 'parts', files: 'parts',
  say: ['A lever that closes a circuit. It acts at once, with no save button.', '一根接通电路的拉杆。拨了就生效，不用再按保存。'],
  mini: (x) => `<label class="switch"><span><b>${x.T('Quiet after ten', '十点后静音')}</b></span>${ONOFF(x)}<input type="checkbox" role="switch" checked></label>`,
  examples: [{ x: (x) => `<label class="switch">
  <span><b>${x.T('Quiet after ten', '十点后静音')}</b><small>${x.T('Messages wait until morning', '消息等到早上再提醒')}</small></span>
  ${ONOFF(x)}
  <input type="checkbox" role="switch" checked>
</label>
<label class="switch">
  <span><b>${x.T('Share my calendar', '共享我的日历')}</b><small>${x.T('Family can see it, but not change it', '家人能看，不能改')}</small></span>
  ${ONOFF(x)}
  <input type="checkbox" role="switch">
</label>`, stack: true }],
  use: [['Settings that act at once', '马上生效的设置']],
  not: [['Anything with a save button', '有保存按钮的地方', 'tick']],
  keys: [['Space', '空格', 'Switch', '拨动']],
  ai: ['Add a switch for ⟨setting⟩. Use label.switch with role="switch", name it by what is true when on, and keep the On and Off words.', '加一个开关：⟨设置⟩。用 label.switch 和 role="switch"，名字写打开时的状态，保留“开”“关”两个字。'] },

{ id: 'search', group: 'enter', name: ['Search', '搜索'], doc: 'parts', files: 'parts',
  say: ['The handle of the glass runs into the line you write on. Matching letters are marked.', '放大镜的柄连着写字的线，找到的字会标出来。'],
  mini: (x) => `<div class="search" data-search="find-mini">${lens}<input type="search" autocomplete="off" ${x.label('Search', '搜索')} ${x.hold('Search', '搜索')}></div><span id="find-mini" hidden></span>`,
  examples: [{ x: (x) => `<div class="search" data-search="shelf">
  ${lens}
  <input type="search" autocomplete="off" ${x.label('Search the shelf', '搜索书架')} ${x.hold('Search the shelf', '搜索书架')}>
</div>
<ul class="shelf" id="shelf">
  <li>${x.T('A field guide to coral', '珊瑚图鉴')}</li>
  <li>${x.T('Letters from the coast', '海岸来信')}</li>
  <li>${x.T('Tides and how to read them', '怎么看潮汐')}</li>
  <li>${x.T('Cooking for one', '一个人的饭')}</li>
  <li>${x.T('The quiet radio', '安静的收音机')}</li>
</ul>
<p class="nothing" data-nothing-for="shelf" hidden>
  ${x.T('Nothing matches “<span data-query></span>”.', '没有找到“<span data-query></span>”。')}
  <button class="quiet" type="button" data-clear>${x.T('Show all', '显示全部')}</button>
</p>`, stack: true }],
  use: [['Ten rows or more', '十行以上的内容']],
  not: [['A handful of rows people can see at once', '一眼能看完的几行']],
  keys: [['Escape', 'Esc', 'Clear', '清除']],
  ai: ['Add search to ⟨list or table⟩. Use .search with data-search, and write what to show when nothing matches with data-nothing-for.', '给⟨列表或表格⟩加搜索。用 .search 和 data-search，再用 data-nothing-for 写好找不到时显示什么。'] },

{ id: 'table', group: 'show', name: ['Table', '表格'], doc: 'parts', files: 'parts',
  say: ['Rows on lines. The sorted column carries the accent line, and amounts can hang like plumb lines.', '一行一条线。排序的那一列下面有粗线，数量可以像铅垂线一样挂下来。'],
  mini: (x) => `<table class="table" data-sort><thead><tr><th scope="col" aria-sort="descending" data-first="descending"><button type="button">${x.T('Depth', '深度')}</button></th><th scope="col"><button type="button">${x.T('Place', '地点')}</button></th></tr></thead><tbody><tr><td class="plumb" style="--v:.8" data-value="14.2">14.2&nbsp;m</td><td>${x.T('The wreck', '沉船')}</td></tr><tr><td class="plumb" style="--v:.5" data-value="9.6">9.6&nbsp;m</td><td>${x.T('Coral garden', '珊瑚花园')}</td></tr></tbody></table>`,
  examples: [{ x: (x) => table(x, 'dives'), stack: true }],
  use: [['Many things with the same few facts', '很多东西，每样都有相同的几项信息']],
  not: [['Three things or fewer: write a sentence', '不到三样：写一句话就行']],
  keys: [['Tab', 'Tab', 'Move between column names', '在列名之间移动'], ['Enter', '回车', 'Sort; again to reverse', '排序，再按一次反过来']],
  ai: ['Show ⟨things⟩ in a table with ⟨columns⟩. Use .table with data-sort, .main for the name, data-value for sorting, and check it at 360px.', '用表格显示⟨哪些东西⟩，列有⟨哪些⟩。用 .table 和 data-sort，名字用 .main，排序用 data-value，并在 360px 宽度下检查。'] },

{ id: 'tabs', group: 'show', name: ['Tabs', '标签页'], doc: 'parts', files: 'parts',
  say: ['Different views of one thing. The line sags under the word you choose.', '同一样东西的不同方面。选中的字下面，线会沉下去。'],
  mini: (x) => `<div data-tabs><div class="tabs" ${x.label('Example', '示例')}><button>${x.T('Day', '日')}</button><button>${x.T('Week', '周')}</button></div><div></div><div hidden></div></div>`,
  examples: [{ x: (x) => `<div data-tabs>
  <div class="tabs" ${x.label('About the trip', '关于这次旅行')}>
    <button>${x.T('Route', '路线')}</button>
    <button>${x.T('Packing', '行李')}</button>
    <button>${x.T('People', '同行')}</button>
  </div>
  <div><p class="read">${x.T('Ferry at nine, then two hours along the coast. The last kilometre is on foot.', '九点的轮渡，然后沿海岸开两个小时，最后一公里走过去。')}</p></div>
  <div hidden><p class="read">${x.T('One bag each. The room has towels, but no hair dryer.', '每人一个包。房间有毛巾，没有吹风机。')}</p></div>
  <div hidden><p class="read">${x.T('Four of us. Lin joins on Saturday.', '我们四个，林星期六来。')}</p></div>
</div>`, stack: true }],
  use: [['Two to five views of the same thing', '同一样东西的两到五个方面']],
  not: [['Choosing a value', '选一个值', 'choice'], ['Steps in order', '有先后的步骤']],
  keys: [['Left and Right', '左右方向键', 'Next view', '下一个'], ['Home and End', 'Home 和 End', 'First and last', '第一个和最后一个']],
  ai: ['Split ⟨content⟩ into tabs: ⟨names⟩. Use data-tabs, one panel per button in the same order, names of one or two words.', '把⟨内容⟩分成标签页：⟨名字⟩。用 data-tabs，每个按钮对应一块内容，顺序一致，名字只用一两个词。'] },

{ id: 'message', group: 'show', name: ['Message', '提示'], doc: 'parts', files: 'parts',
  say: ['Something to know, right where it matters.', '该知道的事，写在用得到的地方。'],
  mini: (x) => `<p class="message" data-tone="warn"><strong>${x.T('Closed Monday', '周一不开')}</strong><span></span></p>`,
  examples: [{ x: (x) => `<p class="message" data-tone="warn">
  <strong>${x.T('Closed on Monday', '星期一不开门')}</strong>
  <span>${x.T('Orders placed on Sunday go out on Tuesday.', '星期日下的单，星期二寄出。')}</span>
</p>
<p class="message" data-tone="danger">
  <strong>${x.T('Not sent', '没有寄出')}</strong>
  <span>${x.T('The address is missing a street number. Add it and send again.', '地址少了门牌号，补上再寄一次。')}</span>
</p>
<p class="message" data-tone="good">
  <strong>${x.T('All paid', '已付清')}</strong>
  <span>${x.T('Nothing is due until March.', '三月之前没有要付的。')}</span>
</p>`, stack: true }],
  use: [['Facts people need before they act', '动手之前要知道的事']],
  not: [['Something that just happened', '刚刚发生的事', 'notification'], ['One wrong field', '某一个输入框填错了', 'field']],
  keys: [],
  ai: ['Add a message about ⟨what⟩ next to ⟨where it matters⟩. Use .message with a data-tone. Say what to do, not only what is wrong.', '在⟨用得到的地方⟩加一条提示，说明⟨什么⟩。用 .message 和 data-tone。要写怎么办，不能只写哪里不对。'] },

{ id: 'photo', group: 'show', name: ['Photo', '照片'], doc: 'parts', files: 'parts',
  say: ['A picture tied to its words by a line. Click it to see it large.', '一条线把照片和文字系在一起。点一下看大图。'],
  mini: (x) => `<img class="thumb" src="${x.img('hatch.jpg')}" width="1000" height="700" ${x.alt('An oval hatch in a wreck, with pink coral along its edge', '沉船上的椭圆形舱口，边缘长着粉色的珊瑚')}>`,
  examples: [{ x: (x) => `<figure class="plate">
  <button class="look" type="button" data-opens="large" ${x.label('See the photo larger', '放大照片')}>
    <img src="${x.img('hatch.jpg')}" width="1000" height="700" ${x.alt('An oval hatch in a wreck, with pink coral along its edge', '沉船上的椭圆形舱口，边缘长着粉色的珊瑚')}>
  </button>
  <figcaption>${x.T('The hatch at 14 m. The pink is alive; the paint is long gone.', '14 米处的舱口。粉色的是活的，油漆早就没有了。')}</figcaption>
</figure>

<dialog class="tide viewer" id="large" ${x.label('Photo', '照片')}>
  <form class="tide-body" method="dialog">
    <img src="${x.img('wreck.jpg')}" width="1920" height="1080" ${x.alt('The whole wreck, covered in coral, with fish above it', '长满珊瑚的整条沉船，上方有鱼')}>
    <footer>
      <p>${x.T('The whole hull, from just above the hatch.', '整个船身，从舱口上方看过去。')}</p>
      <button class="icon" value="" ${x.label('Close', '关闭')}>${svg('close')}</button>
    </footer>
  </form>
</dialog>`, stack: true }],
  use: [['Photos with something to say about them', '有话可说的照片']],
  not: [['Decoration', '装饰']],
  keys: [['Enter', '回车', 'See it large', '看大图'], ['Escape', 'Esc', 'Close', '关闭']],
  ai: ['Add the photo ⟨file⟩ with a caption. Use figure.plate. The caption says something the picture can’t; the alt text says what is in it.', '放上照片⟨文件⟩，配一句说明。用 figure.plate。说明写照片里看不到的事，alt 写照片里有什么。'] },

{ id: 'window', group: 'answer', name: ['Window', '弹出窗口'], doc: 'parts', files: 'parts',
  say: ['Rises from the bottom like water. The page behind goes under.', '像水一样从底下涨上来，后面的页面沉下去。'],
  mini: (x) => `<button class="quiet" type="button" data-opens="ask">${x.T('Open it', '打开看看')}</button>`,
  examples: [{ x: (x) => `<button class="quiet" type="button" data-opens="ask">${x.T('Empty the album', '清空相册')}</button>

<dialog class="tide" id="ask" aria-labelledby="ask-title">
  <form class="tide-body" method="dialog">
    <h2 id="ask-title">${x.T('Empty the album?', '清空相册？')}</h2>
    <div>
      <p class="say">${x.T('All 48 photos will be deleted from every device. This can’t be undone.', '48 张照片会从所有设备上删除，不能恢复。')}</p>
      <div class="tide-actions">
        <button class="action danger" value="empty"><span>${x.T('Empty the album', '清空相册')}</span></button>
        <button class="quiet" value="" autofocus>${x.T('Keep them', '留着')}</button>
      </div>
    </div>
  </form>
</dialog>` },
    { title: ['With something to fill in', '里面可以填写'], x: (x) => `<button class="quiet" type="button" data-opens="rename">${x.T('Rename the album', '给相册改名')}</button>

<dialog class="tide" id="rename" aria-labelledby="rename-title">
  <form class="tide-body" method="dialog">
    <h2 id="rename-title">${x.T('Rename the album', '给相册改名')}</h2>
    <div>
      <div class="field">
        <label class="field-label" for="album">${x.T('Name', '名字')}</label>
        <input class="write" id="album" type="text" autocomplete="off" required value="${x.lang === 'en' ? 'Summer on the coast' : x.lang === 'zh' ? '海边的夏天' : ''}" ${x.missing('Give the album a name.', '给相册起个名字。')}>
      </div>
      <div class="tide-actions">
        <button class="action" value="save"><span>${x.T('Rename', '改名')}</span></button>
        <button class="quiet" value="" formnovalidate>${x.T('Cancel', '取消')}</button>
      </div>
    </div>
  </form>
</dialog>` }],
  js: (x) => `const answer = await Endless.open(dialog);
if (answer === 'empty') emptyAlbum();   // ${x.T('empty text when closed or cancelled', '关闭或取消时是空的')}`,
  use: [['A question that must be answered first', '必须先回答的问题'], ['A short task that belongs to this page', '属于这个页面的小任务']],
  not: [['Deleting one thing: delete it and offer Undo', '只删一样：直接删，给一个“撤销”', 'notification'], ['A long form: give it its own page', '很长的表单：单独做一页']],
  keys: [['Tab', 'Tab', 'Stays inside the window', '只在窗口里移动'], ['Escape', 'Esc', 'Close without changing', '关闭，不改变']],
  ai: ['Add a window that asks ⟨question⟩. Use dialog.tide. Say what will happen, name the buttons by what they do, and put autofocus on the safe one.', '加一个窗口，问⟨什么⟩。用 dialog.tide。写清楚会发生什么，按钮直接写做什么，autofocus 放在安全的那个上。'] },

{ id: 'notification', group: 'answer', name: ['Notification', '通知'], doc: 'parts', files: 'parts',
  say: ['Floats up after something happened. Its line drains as its time runs out.', '事情发生之后浮上来。时间快到时，下面的线会流尽。'],
  mini: (x) => `<button class="quiet" type="button" data-demo="undo">${x.T('Show one', '看一个')}</button>`,
  examples: [{ x: (x) => `<button class="quiet" type="button" data-demo="undo">${x.T('Delete a photo', '删除一张照片')}</button>
<button class="quiet" type="button" data-demo="plain">${x.T('Copy the link', '复制链接')}</button>
<button class="quiet" type="button" data-demo="wrong">${x.T('Lose the connection', '断开网络')}</button>`, only: 'js' }],
  js: (x) => `Endless.notice({
  text: '${x.T('Photo deleted.', '照片已删除。')}',
  action: '${x.T('Undo', '撤销')}',
  run: () => restore(photo),
});

Endless.notice({ text: '${x.T('Link copied.', '链接已复制。')}' });

Endless.notice({
  text: '${x.T('Not saved. Check your connection.', '没有保存，请检查网络。')}',
  tone: 'danger',
});`,
  use: [['Saying that something just happened', '告诉人刚刚发生了什么'], ['Undo after deleting', '删除之后给一个“撤销”']],
  not: [['Anything a person must read', '必须看到的内容', 'message']],
  keys: [['Tab', 'Tab', 'Moving into it stops the clock', '移进去就停止计时']],
  ai: ['After ⟨action⟩, show a notification. Use Endless.notice. If something was deleted, add Undo and make it work.', '⟨做完什么⟩之后显示通知。用 Endless.notice。如果是删除，加上“撤销”，并且真的能恢复。'] },

{ id: 'icon-name', group: 'answer', name: ['Icon name', '图标的名字'], doc: 'parts', files: 'parts',
  say: ['Rest on an icon and a small flag tells you its name.', '停在图标上，会升起一面小旗，告诉你它叫什么。'],
  mini: (x) => `<button class="icon" type="button" ${x.label('Add', '添加')}>${svg('add')}</button><button class="icon" type="button" ${x.label('Search', '搜索')}>${svg('search')}</button>`,
  examples: [{ x: (x) => `<button class="icon" type="button" ${x.label('Add a photo', '添加照片')}>${svg('add')}</button>
<button class="icon" type="button" ${x.label('Search photos', '搜索照片')}>${svg('search')}</button>
<button class="icon" type="button" ${x.label('Edit the album', '编辑相册')}>${svg('edit')}</button>` }],
  use: [['Every icon button gets one by itself', '每个图标按钮都会自动有']],
  not: [['Anything a person needs: phones can’t hover', '必须知道的内容：手机上没有悬停', 'message']],
  keys: [['Tab', 'Tab', 'Shows the name when you reach the icon', '移到图标上就会显示']],
  ai: ['Give every icon button an aria-label; the flag comes by itself. Use data-flag for a shorter text. Never use title.', '每个图标按钮都写 aria-label，小旗会自动出现。想显示更短的字就用 data-flag。不要用 title。'] },
];
