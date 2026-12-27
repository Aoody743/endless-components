// Names and notes for the looks. Order here is the order on every page.
export const COLORS = [
  { id: 'deep', name: ['Deep sea', '深海'], short: ['The default', '默认'], note: ['White above the water, teal below it', '水面上是白，水面下是青'], good: ['Anything', '什么都合适'] },
  { id: 'coral', name: ['Coral', '珊瑚'], short: ['People, events', '人、活动'], note: ['A reef by day, and by torch light at night', '白天的礁石，夜里手电照着的礁石'], good: ['People, events, food', '人、活动、吃的'] },
  { id: 'kelp', name: ['Kelp', '海藻'], short: ['Nature, notes', '自然、笔记'], note: ['Olive blades, gold light through green water', '橄榄色的叶子，绿水里的金光'], good: ['Nature, notes, gardens', '自然、笔记、花园'] },
  { id: 'sand', name: ['Sand', '沙'], short: ['Travel, family', '旅行、家庭'], note: ['Yellow ground with the sea behind it', '脚下是黄沙，远处是海'], good: ['Travel, family, printed things', '旅行、家庭、印刷品'] },
  { id: 'ink', name: ['Ink', '墨'], short: ['Writing, photos', '写作、摄影'], note: ['Thin ink and full ink on white paper', '白纸上的淡墨和浓墨'], good: ['Writing, portfolios, photos', '写作、作品集、照片'] },
  { id: 'dusk', name: ['Dusk', '暮'], short: ['Evening, music', '夜晚、音乐'], note: ['Blue haze and one band of orange', '一片蓝雾，剩一道橙'], good: ['Evenings, music, clubs', '夜晚、音乐、社团'] },
];
export const THEMES = [
  { id: 'radio', name: ['Radio club', '无线电社'], short: ['Example theme', '主题示例'] },
];
export const FONTS = [
  { id: 'sea', name: ['Sea', '海'], short: ['Reading', '阅读'], good: ['Reading and personal sites', '阅读、个人网站'],
    made: ['Fraunces, Crimson Pro and Figtree, with Noto Serif SC and Noto Sans SC', 'Fraunces、Crimson Pro、Figtree，配思源宋体和思源黑体'],
    npm: ['@fontsource-variable/noto-serif-sc', '@fontsource-variable/noto-sans-sc'] },
  { id: 'neox', name: ['NeoX', 'NeoX'], short: ['Technology', '科技'], good: ['Technology and personal tools', '科技、个人工具'],
    made: ['NeoX Display, Text and Mono. Copyright <a href="https://xacademy.cc">X&nbsp;Academy</a>', 'NeoX Display、Text、Mono，版权归 <a href="https://xacademy.cc">X&nbsp;Academy</a> 所有'],
    limit: ['Shows if NeoX is installed on your computer. Otherwise you see Plex.', '电脑上装了 NeoX 才会显示，没有装的话看到的是 Plex。'],
    npm: ['@fontsource/ibm-plex-sans-sc'], also: ['fonts/plex.css'] },
  { id: 'plex', name: ['Plex', 'Plex'], short: ['Tools and apps', '工具、应用'], good: ['Technology, tools and everyday apps', '科技、工具、日常应用'],
    made: ['IBM Plex Sans, Plex Sans SC and Plex Mono, one family', 'IBM Plex Sans、Plex Sans SC、Plex Mono，同一个家族'],
    npm: ['@fontsource/ibm-plex-sans-sc'] },
  { id: 'poster', name: ['Poster', '海报'], short: ['Events, clubs', '活动、社团'], good: ['Events, clubs, food and shops', '活动、社团、吃的、小店'],
    made: ['Smiley Sans for titles in both languages, Familjen Grotesk with Noto Sans SC for text', '两种文字的标题都用得意黑，正文用 Familjen Grotesk 配思源黑体'],
    npm: ['@fontsource/smiley-sans', '@fontsource-variable/noto-sans-sc'] },
  { id: 'letter', name: ['Letter', '信'], short: ['Notes, letters', '便笺、书信'], good: ['Notes, letters and invitations', '便笺、书信、请柬'],
    made: ['Newsreader with Zhuque Fangsong for titles and light Noto Serif SC for text', 'Newsreader，标题配朱雀仿宋，正文配细的思源宋体'],
    npm: ['@chinese-fonts/zqfs', '@fontsource-variable/noto-serif-sc', '@fontsource-variable/noto-sans-sc'] },
];
export const BUTTONS = [
  { id: 'water', name: ['Water', '水'], short: ['Calm', '平静'], note: ['Liquid rises inside the block', '水在色块里升起来'] },
  { id: 'seal', name: ['Seal', '印'], short: ['Handmade', '手作'], note: ['A worn stamp that turns solid', '用旧的印，按下去墨就实了'] },
  { id: 'brush', name: ['Brush', '笔'], short: ['Expressive', '有表现力'], note: ['One wide stroke, dry at the end', '一笔刷过去，收笔见飞白'] },
  { id: 'line', name: ['Line', '线'], short: ['Editorial', '刊物感'], note: ['Large type and a line that moves', '只有大字，和一条会走的线'] },
  { id: 'gauge', name: ['Gauge', '表'], short: ['Technical', '技术感'], note: ['Ticks light up in order', '刻度依次亮起'] },
];
export const TOKENS = [
  ['bg', 'The page', '页面底色'], ['surface', 'A quiet area on the page', '页面上安静的一块'],
  ['text', 'Main text', '正文'], ['text-2', 'Text of less weight', '次要文字'], ['muted', 'Labels and small facts', '标签和小字'],
  ['line', 'Lines between rows', '行与行之间的线'], ['line-strong', 'Lines you write on', '填写用的线'],
  ['accent', 'What is chosen, and the main button', '选中的东西，还有主按钮'], ['on-accent', 'Text on the main button', '主按钮上的字'],
  ['selection', 'Marked text', '标出来的文字'], ['good', 'Went well', '顺利'], ['warn', 'Take care', '留意'], ['danger', 'Wrong, or deletes something', '出错，或要删除'],
];
// A style is one color set, one font set and one button that look right together.
export const STYLES = [
  { id: 'calm', name: ['Calm', '平静'], good: ['Our default, for anything', '默认的一套，什么都合适'], look: ['deep', 'sea', 'water'] },
  { id: 'warm', name: ['Warm', '温暖'], good: ['Invitations, travel, family', '请柬、旅行、家庭'], look: ['sand', 'letter', 'seal'] },
  { id: 'bookish', name: ['Bookish', '书卷'], good: ['Writing, portfolios', '写作、作品集'], look: ['ink', 'sea', 'line'] },
  { id: 'precise', name: ['Precise', '精密'], good: ['Tools, data, hardware', '工具、数据、硬件'], look: ['dusk', 'plex', 'gauge'] },
  { id: 'lively', name: ['Lively', '热闹'], good: ['Events, clubs, food', '活动、社团、吃的'], look: ['coral', 'poster', 'brush'] },
  { id: 'natural', name: ['Natural', '自然'], good: ['Gardens, notes, outdoors', '花园、笔记、户外'], look: ['kelp', 'letter', 'line'] },
];
// Shown on the Principles page, and sent along with every request for a new style.
export const PRINCIPLES = [
  [['Say one thing first', '先只说一件事'], ['The first view has one message, one main button and one picture. The rest can wait until someone scrolls.', '第一屏只有一句话、一个主要按钮、一张图。其他的等人往下看再说。']],
  [['Start from a real thing', '从一个真实的东西开始'], ['Take colors and shapes from the project’s own world: a place, a tool, a printed page. “Modern and clean” is not a starting point.', '颜色和形状取自项目自己的世界：一个地方、一件工具、一张印刷品。“现代简洁”不算起点。']],
  [['Keep one thing people remember', '留一样让人记得住的'], ['Each page gets one strong idea. Everything around it stays quiet.', '每个页面只有一个强的想法，周围的都安静。']],
  [['Use space before boxes', '先用空白，再用框'], ['Show what belongs together with distance and size. If that isn’t enough, add a line. A box comes last.', '用远近和大小说明谁和谁是一起的。不够再加一条线，框放在最后。']],
  [['Let one color mean one thing', '一个颜色只有一个意思'], ['The accent marks what can be pressed and what is chosen. When it is everywhere, it says nothing.', '强调色只给能按的和选中的。到处都是，就等于没说。']],
  [['Treat both languages as the original', '两种语言都是原文'], ['Write the English and the Chinese separately, never word for word. Match their size and weight, and don’t slant Chinese.', '中文和英文分开写，不逐字翻译。大小和粗细配到一致，中文不用斜体。']],
  [['Make every control answer', '每个控件都要有回应'], ['A button says what it will do, shows that it is working, then says it is done. Offer undo instead of asking twice.', '按钮先说清楚要做什么，再显示正在做，最后说做好了。能撤销，就不用反复确认。']],
  [['Refuse the usual answer', '不用现成的答案'], ['No purple gradients, rows of rounded cards, small capital labels or emoji for icons, unless the project truly calls for them.', '不用紫色渐变、一排排圆角卡片、小号大写标签、表情图标，除非项目真的需要。']],
  [['Look before you call it done', '看过才算做完'], ['Check a narrow phone, dark mode, the keyboard, a very long name and an empty list.', '看窄屏手机、深色模式、键盘操作、很长的名字、空的列表。']],
];

// Other names people type when they look for a component.
export const FIND = {
  button: 'primary submit cta 提交', quiet: 'secondary link ghost 图标 删除', menu: 'dropdown context more 下拉 更多', field: 'input textarea form 输入框 表单', list: 'select dropdown combobox picker 下拉 选择器',
  choice: 'radio segmented toggle 单选 分段', date: 'calendar picker time 日历', ruler: 'slider range number 滑块 数字', tick: 'checkbox check 复选框', switch: 'toggle on off 开关', search: 'find filter 查找 筛选',
  table: 'data grid rows sort 数据 排序', tabs: 'navigation 切换', message: 'alert banner callout error 警告 错误', photo: 'image picture gallery 图片 相册', window: 'modal dialog popup sheet 弹窗 对话框', notification: 'toast snackbar 消息', 'icon-name': 'tooltip hint 提示',
};
