/* Endless controls: behavior for controls.css. No dependencies.
   Call Endless.controls(root) after adding markup. Every control reports through a normal "change" event. */
(() => {
  const html = document.documentElement;
  const lang = () => html.lang || 'en';
  const zh = () => lang().startsWith('zh');
  let count = 0;
  const idOf = (el) => (el.id ||= 'e-' + ++count);
  const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };
  const changed = (el) => el.dispatchEvent(new Event('change', { bubbles: true }));

  /* Open and close a panel. The arrow must always tell the truth: closed, it points to where the panel will appear.
     So a field opens down and scrolls the page if it needs room. data-side="up" opens up, for bars at the bottom.
     Only at the very end of a page does a field flip, and then its arrow flips too. */
  function panelFor(field, button, panel, onClose = () => {}) {
    const fixedUp = field.dataset.side === 'up';
    const turn = (up) => { panel.toggleAttribute('data-up', up); button.toggleAttribute('data-up', up); };
    turn(fixedUp);
    const place = (instant) => {
      const cap = (px) => { if (panel.matches('[role="listbox"]')) panel.style.maxHeight = `min(420px, 60vh, ${Math.max(160, px)}px)`; };
      const box = button.getBoundingClientRect();
      const above = field.getBoundingClientRect().top - 12;
      if (fixedUp) cap(above);
      else {
        panel.style.maxHeight = '';
        turn(false);
        const floor = innerHeight - (parseFloat(getComputedStyle(html).scrollPaddingBottom) || 0) - 8;
        const canScroll = Math.max(0, Math.min(html.scrollHeight - innerHeight - scrollY, box.top - 32));
        const below = floor - box.bottom + canScroll;
        const up = panel.offsetHeight > below && above > below;
        turn(up);
        cap(up ? above : below);
        const short = box.bottom + panel.offsetHeight - floor;
        if (!up && short > 0) scrollBy({ top: Math.min(short, canScroll), behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      const left = field.getBoundingClientRect().left;
      const room = html.clientWidth - 8 - panel.offsetWidth;
      const want = field.dataset.align === 'end' ? field.offsetWidth - panel.offsetWidth : 0;
      panel.style.left = Math.max(8 - left, Math.min(want, room - left)) + 'px'; /* slide sideways to stay on screen */
    };
    const isOpen = () => panel.hasAttribute('data-open');
    const open = (instant = false) => { panel.toggleAttribute('data-instant', instant); panel.toggleAttribute('data-open', true); place(instant); button.setAttribute('aria-expanded', 'true'); };
    const close = (refocus) => {
      if (!isOpen()) return;
      panel.removeAttribute('data-open'); button.setAttribute('aria-expanded', 'false'); onClose();
      if (refocus) button.focus();
    };
    document.addEventListener('pointerdown', (e) => { if (!field.contains(e.target)) close(); });
    field.addEventListener('focusout', (e) => { if (e.relatedTarget && !field.contains(e.relatedTarget)) close(); });
    return { open, close, isOpen };
  }

  /* data-choices: a fieldset of radios with one sliding line. */
  function choices(group) {
    const move = () => {
      const label = group.querySelector('input:checked')?.closest('label');
      if (!label || !label.offsetWidth) return;
      group.style.setProperty('--mark-x', label.offsetLeft + 'px');
      group.style.setProperty('--mark-w', label.offsetWidth / 100);
    };
    group.addEventListener('change', move);
    const watch = new ResizeObserver(move);
    group.querySelectorAll('label').forEach((l) => watch.observe(l));
    move();
    requestAnimationFrame(() => requestAnimationFrame(() => group.toggleAttribute('data-ready', true)));
    group.refresh = move;
  }

  /* A click made with the keyboard has no click count. Keyboard users get no opening animation. */
  const byKey = (e) => e.detail === 0;

  /* data-pick: a hidden input, a label and a <ul> of options. */
  function pick(field) {
    const input = field.querySelector('input');
    const label = field.querySelector('.field-label');
    const list = field.querySelector('ul');
    const options = [...list.children];
    const shown = make('span');
    const button = make('button', { type: 'button', className: 'pick' }, shown);
    label.after(button);
    list.classList.add('panel'); list.toggleAttribute('data-instant', true); /* close without playing the closing motion as the page loads */
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-labelledby', idOf(label));
    for (const [k, v] of Object.entries({ role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': idOf(list), 'aria-labelledby': idOf(label) })) button.setAttribute(k, v);
    label.addEventListener('click', () => button.focus());

    let active = -1;
    const point = (i, reveal) => {
      active = i;
      options.forEach((o, n) => o.toggleAttribute('data-active', n === i));
      if (i < 0) button.removeAttribute('aria-activedescendant');
      else button.setAttribute('aria-activedescendant', idOf(options[i]));
      if (i < 0 || !reveal) return;
      const { offsetTop: top, offsetHeight: height } = options[i];
      if (top < list.scrollTop) list.scrollTop = top;
      else if (top + height > list.scrollTop + list.clientHeight) list.scrollTop = top + height - list.clientHeight;
    };
    const current = () => options.findIndex((o) => o.dataset.value === input.value);
    const show = () => {
      options.forEach((o) => o.setAttribute('aria-selected', String(o.dataset.value === input.value)));
      shown.replaceChildren(...(options[current()]?.querySelector('.name').cloneNode(true).childNodes ?? []));
    };
    const choose = (i) => {
      const value = options[i]?.dataset.value;
      panel.close();
      if (value === undefined || value === input.value) return;
      input.value = value; show(); changed(input);
    };
    const panel = panelFor(field, button, list, () => point(-1));
    options.forEach((o, i) => {
      o.classList.add('option'); o.setAttribute('role', 'option'); idOf(o);
      o.addEventListener('pointermove', () => active !== i && point(i));
      o.addEventListener('click', () => choose(i));
    });
    list.addEventListener('pointerdown', (e) => e.preventDefault());
    button.addEventListener('click', (e) => { button.focus(); /* Safari does not focus a clicked button */ if (panel.isOpen()) panel.close(); else { panel.open(byKey(e)); point(current(), true); } });

    let typed = '', timer;
    button.addEventListener('keydown', (e) => {
      const last = options.length - 1;
      const open = panel.isOpen();
      const go = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last }[e.key];
      if (go !== undefined) { e.preventDefault(); if (open) point(go, true); else { panel.open(true); point(Math.max(0, current()), true); } }
      else if ((e.key === 'Enter' || (e.key === ' ' && !typed)) && open) { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape' && open) { e.preventDefault(); panel.close(); }
      else if (e.key === 'Tab' && open) choose(active);
      else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed += e.key.toLowerCase(); clearTimeout(timer); timer = setTimeout(() => { typed = ''; }, 600);
        if (!open) { panel.open(true); point(current(), true); } /* hidden options have no readable text */
        const hit = options.findIndex((o) => o.innerText.trim().toLowerCase().startsWith(typed));
        if (hit >= 0) point(hit, true);
      }
    });
    input.dataset.initial = input.value;
    field.refresh = show;
    show();
  }

  /* data-date: a hidden input holding YYYY-MM-DD, a label, and optional data-max. */
  function date(field) {
    const input = field.querySelector('input');
    const label = field.querySelector('.field-label');
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
    const say = (d, options) => new Intl.DateTimeFormat(zh() ? 'zh-CN' : 'en-US', options).format(d);
    const today = () => iso(new Date());
    const max = () => (field.dataset.max === 'today' ? today() : field.dataset.max || '9999-12-31');
    if (!input.value) input.value = input.defaultValue = today();

    const shown = make('span');
    const weekday = make('span', { className: 'note' });
    const button = make('button', { type: 'button', className: 'pick' }, shown, weekday);
    const box = make('div', { className: 'panel calendar' });
    button.setAttribute('aria-haspopup', 'dialog'); button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-labelledby', `${idOf(label)} ${idOf(button)}`);
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', idOf(label));
    label.after(button); field.append(box);
    label.addEventListener('click', () => button.focus());
    const panel = panelFor(field, button, box);

    let cursor = parse(input.value);
    const show = () => { const d = parse(input.value); shown.textContent = input.value.replaceAll('-', '.'); weekday.textContent = say(d, { weekday: 'long' }); };
    const jump = (months) => { const day = cursor.getDate(); cursor = new Date(cursor.getFullYear(), cursor.getMonth() + months, 1); cursor.setDate(Math.min(day, new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate())); };
    const draw = (focus) => {
      if (iso(cursor) > max()) cursor = parse(max());
      const y = cursor.getFullYear(), m = cursor.getMonth();
      const turn = (step) => {
        const b = make('button', { type: 'button', className: step < 0 ? 'back' : 'next', textContent: say(new Date(y, m + step, 1), { month: 'short' }), disabled: iso(new Date(y, m + step, 1)) > max() });
        b.addEventListener('click', () => { jump(step); draw(); box.querySelector(step < 0 ? 'header button' : 'header button:last-child').focus(); });
        return b;
      };
      const title = make('strong', { textContent: say(cursor, { year: 'numeric', month: 'long' }) });
      title.setAttribute('aria-live', 'polite');
      const first = zh() ? 1 : 0; /* weeks start on Monday in Chinese, Sunday in US English */
      const head = make('tr');
      for (let i = 0; i < 7; i++) head.append(make('th', { scope: 'col', textContent: say(new Date(2023, 0, 1 + first + i), { weekday: 'narrow' }) }));
      const body = make('tbody');
      const lead = (new Date(y, m, 1).getDay() - first + 7) % 7;
      const days = new Date(y, m + 1, 0).getDate();
      for (let at = -lead; at < days; at += 7) {
        const row = make('tr');
        for (let i = at; i < at + 7; i++) {
          const cell = make('td');
          if (i >= 0 && i < days) {
            const d = new Date(y, m, i + 1), key = iso(d);
            const b = make('button', { type: 'button', textContent: i + 1, disabled: key > max(), tabIndex: key === iso(cursor) ? 0 : -1 });
            b.dataset.day = key;
            b.setAttribute('aria-label', say(d, { dateStyle: 'full' }));
            b.setAttribute('aria-pressed', String(key === input.value));
            if (key === today()) b.setAttribute('aria-current', 'date');
            cell.append(b);
          }
          row.append(cell);
        }
        body.append(row);
      }
      box.replaceChildren(make('header', {}, turn(-1), title, turn(1)), make('table', {}, make('thead', {}, head), body));
      if (focus) box.querySelector(`[data-day="${iso(cursor)}"]`)?.focus({ preventScroll: true });
    };
    button.addEventListener('click', (e) => {
      if (panel.isOpen()) return panel.close();
      cursor = parse(input.value); draw(); panel.open(byKey(e)); draw(true);
    });
    box.addEventListener('click', (e) => {
      const day = e.target.closest('[data-day]')?.dataset.day;
      if (!day) return;
      input.value = day; show(); panel.close(true); changed(input);
    });
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); return panel.close(true); }
      if (!e.target.dataset.day) return;
      const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (by) cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + by);
      else if (e.key === 'PageUp') jump(-1);
      else if (e.key === 'PageDown') jump(1);
      else return;
      e.preventDefault(); draw(true);
    });
    input.dataset.initial = input.value;
    field.refresh = show;
    show();
  }

  /* data-ruler: a text input for the number; data-min, -max, -step, -minor, -major and -limit. */
  function ruler(field) {
    const text = field.querySelector('input');
    const { min, max, step, minor, major, limit = Infinity } = Object.fromEntries(Object.entries(field.dataset).map(([k, v]) => [k, Number(v)]));
    const places = (String(field.dataset.step).split('.')[1] || '').length;
    const at = (v) => (v - min) / (max - min);
    const NS = 'http://www.w3.org/2000/svg';
    const ticks = (cls) => {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', cls); svg.setAttribute('aria-hidden', 'true');
      for (let v = min; v <= max; v += minor) {
        const line = document.createElementNS(NS, 'line');
        const x = at(v) * 100 + '%';
        const h = (v - min) % major === 0 ? 30 : (v - min) % (major / 2) === 0 ? 20 : 12;
        for (const [k, val] of Object.entries({ x1: x, x2: x, y1: 0, y2: h })) line.setAttribute(k, val);
        svg.append(line);
      }
      return svg;
    };
    const range = make('input', { type: 'range', min, max, step });
    range.setAttribute('aria-labelledby', idOf(field.querySelector('label')));
    const scale = make('div', { className: 'ruler-scale' }, ticks('all'), ticks('lit'), make('div', { className: 'mark' }));
    for (let v = min; v <= max; v += major) { const n = make('span', { className: 'num', textContent: v }); n.style.left = at(v) * 100 + '%'; n.setAttribute('aria-hidden', 'true'); scale.append(n); }
    scale.append(range);
    field.querySelector('.ruler-value').after(scale);

    const fit = () => { if (!CSS.supports('field-sizing', 'content')) text.style.width = Math.max(1.2, text.value.length + 0.2 - (text.value.includes('.') ? 0.5 : 0)) + 'ch'; };
    const paint = (v) => { field.style.setProperty('--at', at(v)); field.toggleAttribute('data-over', v > limit); };
    const put = (v, writeText = true) => {
      const n = Math.min(max, Math.max(min, Number.isFinite(v) ? v : Number(range.value)));
      range.value = n; paint(n);
      if (writeText) text.value = n.toFixed(places);
      fit();
      field.dispatchEvent(new CustomEvent('ruler', { detail: n, bubbles: true }));
    };
    const read = () => (text.value.trim() === '' ? NaN : Number(text.value.replace(/[^\d.-]/g, '')));
    range.addEventListener('input', () => put(Number(range.value)));
    text.addEventListener('input', () => { const n = read(); if (n >= min && n <= max) put(n, false); fit(); });
    text.addEventListener('change', () => put(read()));
    text.addEventListener('keydown', (e) => {
      const by = { ArrowUp: 1, ArrowDown: -1 }[e.key];
      if (by) { e.preventDefault(); put(Number(range.value) + by * (e.shiftKey ? major : minor)); }
    });
    field.refresh = () => put(read());
    put(read());
  }

  /* While something is being saved or sent. The button keeps its size, shows its .busy label and ignores clicks. */
  function busy(button, on = true) {
    button.toggleAttribute('data-busy', on);
    if (on) button.setAttribute('aria-disabled', 'true'); else button.removeAttribute('aria-disabled');
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('button[aria-disabled="true"], a.action[aria-disabled="true"]')) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  /* Show the "done" label inside an action button for a moment. */
  function done(button, ms = 2200) {
    button.toggleAttribute('data-done', true);
    clearTimeout(button.doneTimer);
    button.doneTimer = setTimeout(() => button.removeAttribute('data-done'), ms);
  }

  const kinds = { choices, pick, date, ruler };
  function controls(root = document) {
    for (const [name, build] of Object.entries(kinds)) root.querySelectorAll(`[data-${name}]:not([data-built])`).forEach((el) => { el.dataset.built = ''; build(el); });
  }
  const refresh = (root = document) => root.querySelectorAll('[data-built]').forEach((el) => el.refresh?.());
  new MutationObserver(() => refresh()).observe(html, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('reset', (e) => setTimeout(() => {
    e.target.querySelectorAll('input[type="hidden"][data-initial]').forEach((el) => { el.value = el.dataset.initial; }); /* browsers skip hidden inputs */
    refresh(e.target);
  }));

  /* kit is for parts.js and for your own controls: add a builder to kinds, then call controls(). */
  window.Endless = { controls, refresh, busy, done, kit: { kinds, make, idOf, panelFor, byKey, zh } };
  controls();
})();
