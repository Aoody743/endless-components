/* Endless parts: behavior for parts.css. Load it after controls.js. No dependencies. */
(() => {
  const { kinds, make, idOf, panelFor, byKey, zh } = Endless.kit;
  const word = (en, cn) => (zh() ? cn : en);
  const cross = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

  /* ---------- Tide. <dialog class="tide"> with a <form method="dialog">. open() resolves with the value of the button pressed, or ''. ---------- */
  function open(dialog) {
    dialog.returnValue = '';
    dialog.showModal();
    /* Start on the marked button or the first field. On touch, start on the title, so the keyboard doesn't jump up. */
    const title = dialog.querySelector('h2');
    if (title) title.tabIndex = -1;
    (dialog.querySelector('[autofocus]') || (matchMedia('(hover: hover)').matches && dialog.querySelector('input:not([type="hidden"])')) || title || dialog.querySelector('button')).focus({ preventScroll: true });
    Endless.refresh(dialog);
    return new Promise((resolve) => dialog.addEventListener('close', () => resolve(dialog.returnValue), { once: true }));
  }
  document.addEventListener('click', (e) => {
    const opener = e.target.closest?.('[data-opens]');
    if (opener) return void open(document.getElementById(opener.dataset.opens));
    /* A click on the water behind closes it. */
    if (e.target.matches?.('dialog.tide[open]') && e.clientY < e.target.getBoundingClientRect().top) e.target.close('');
  });

  /* A missing answer in a tide: our own words under the field, from data-missing, in place of the browser's bubble. */
  const mark = (input, bad) => {
    input.setAttribute('aria-invalid', String(bad));
    const field = input.closest('.field');
    const hint = field.querySelector('.hint') || field.appendChild(make('p', { className: 'hint', id: 'e-hint-' + idOf(input) }));
    hint.dataset.tone = 'danger'; hint.setAttribute('aria-live', 'polite');
    input.setAttribute('aria-describedby', hint.id);
    hint.textContent = bad ? input.getAttribute(zh() ? 'data-zh-missing' : 'data-en-missing') || input.dataset.missing || word('Fill this in first.', '请先填写。') : '';
  };
  document.addEventListener('invalid', (e) => {
    if (!e.target.closest('.tide .field')) return;
    e.preventDefault(); mark(e.target, true);
    e.target.closest('form').querySelector(':invalid').focus();
  }, true);
  document.addEventListener('input', (e) => { if (e.target.matches('.tide [aria-invalid="true"]') && e.target.validity.valid) mark(e.target, false); });
  document.addEventListener('close', (e) => e.target.matches?.('dialog.tide') && e.target.querySelectorAll('[aria-invalid="true"]').forEach((el) => mark(el, false)), true);

  /* ---------- data-menu: a button followed by a <ul> of buttons. Each choice sends a "choose" event with the item's value. ---------- */
  function menu(field) {
    const button = field.querySelector('button');
    const list = field.querySelector('ul');
    const items = [...list.querySelectorAll('button')];
    list.classList.add('panel', 'menu'); list.toggleAttribute('data-instant', true);
    list.setAttribute('role', 'menu');
    list.setAttribute('aria-labelledby', idOf(button));
    list.querySelectorAll('li').forEach((li) => li.setAttribute('role', 'none'));
    items.forEach((item) => { item.type = 'button'; item.setAttribute('role', 'menuitem'); item.tabIndex = -1; });
    button.setAttribute('aria-haspopup', 'menu'); button.setAttribute('aria-expanded', 'false');
    const panel = panelFor(field, button, list);
    const to = (i) => items[(i + items.length) % items.length].focus({ preventScroll: true });
    button.addEventListener('click', (e) => { if (panel.isOpen()) panel.close(true); else { panel.open(byKey(e)); to(0); } });
    button.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault(); panel.open(true); to(e.key === 'ArrowDown' ? 0 : -1);
    });
    items.forEach((item, i) => {
      item.addEventListener('pointermove', () => document.activeElement !== item && to(i));
      item.addEventListener('click', (e) => { e.stopPropagation(); panel.close(true); field.dispatchEvent(new CustomEvent('choose', { detail: item.value, bubbles: true })); });
    });
    list.addEventListener('keydown', (e) => {
      const i = items.indexOf(document.activeElement);
      const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
      if (go !== undefined) { e.preventDefault(); to(go); }
      else if (e.key === 'Escape') { e.preventDefault(); panel.close(true); }
      else if (e.key === 'Tab') panel.close();
      else if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey) {
        const next = [...items.slice(i + 1), ...items.slice(0, i + 1)].find((x) => x.innerText.trim().toLowerCase().startsWith(e.key.toLowerCase()));
        next?.focus();
      }
    });
  }

  /* ---------- notice({ text, action, run, tone, stay }): floats up, waits, sinks. Pointing at it or tabbing into it stops the clock. ---------- */
  let shelf;
  function notice({ text, action, run, tone, stay = action ? 9000 : 5000 }) {
    if (!shelf) { shelf = make('div', { className: 'notices', popover: 'manual' }); shelf.setAttribute('role', 'status'); document.body.append(shelf); }
    if (shelf.matches(':popover-open')) shelf.hidePopover();
    shelf.showPopover(); /* showing it again puts it above any open window */
    if (!action) [...shelf.children].forEach((old) => !old.querySelector('.quiet') && old.querySelector('p').textContent === text && old.remove()); /* the same news twice is one notice */
    const box = make('div', { className: 'notice' }, make('p', { textContent: text }));
    if (tone) box.dataset.tone = tone;
    box.style.setProperty('--stay', stay + 'ms');
    let left = stay, since = Date.now(), timer;
    const leave = () => {
      clearTimeout(timer);
      if (box.hasAttribute('data-leaving')) return;
      box.toggleAttribute('data-leaving', true);
      setTimeout(() => { box.remove(); if (!shelf.childElementCount && shelf.matches(':popover-open')) shelf.hidePopover(); }, 190);
    };
    const start = () => { clearTimeout(timer); since = Date.now(); timer = setTimeout(leave, left); };
    const stop = () => { clearTimeout(timer); left = Math.max(1200, left - (Date.now() - since)); };
    const busyWith = () => box.matches(':hover') || box.contains(document.activeElement);
    box.addEventListener('pointerenter', stop); box.addEventListener('focusin', stop);
    box.addEventListener('pointerleave', () => busyWith() || start());
    box.addEventListener('focusout', () => setTimeout(() => busyWith() || start()));
    if (action) {
      const b = make('button', { type: 'button', className: 'quiet', textContent: action });
      b.addEventListener('click', () => { run?.(); leave(); });
      box.append(b);
    }
    const x = make('button', { type: 'button', className: 'icon', innerHTML: cross });
    x.setAttribute('aria-label', word('Dismiss', '收起'));
    x.addEventListener('click', leave);
    box.append(x);
    shelf.append(box);
    [...shelf.children].slice(0, -3).forEach((old) => old.remove());
    start();
    return leave;
  }

  /* ---------- data-tabs: a .tabs row of buttons, then one panel for each. ---------- */
  function tabs(group) {
    const row = group.querySelector('.tabs');
    const buttons = [...row.querySelectorAll('button')];
    const panels = [...group.children].filter((el) => el !== row);
    row.setAttribute('role', 'tablist');
    row.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M0 1.500C9 1.500 9 11 22 11H78C91 11 91 1.500 100 1.500"/></svg>');
    const move = () => {
      const on = buttons.find((b) => b.getAttribute('aria-selected') === 'true');
      if (!on?.offsetWidth) return;
      const from = Math.max(0, on.offsetLeft - 14); /* the first word keeps the dip inside the column */
      row.style.setProperty('--mark-x', from + 'px');
      row.style.setProperty('--mark-w', on.offsetLeft + on.offsetWidth + 14 - from + 'px');
    };
    const select = (i, focus) => {
      buttons.forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; panels[n].hidden = n !== i; });
      move(); Endless.refresh(panels[i]);
      if (focus) buttons[i].focus();
    };
    buttons.forEach((b, i) => {
      b.type = 'button';
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', idOf(panels[i]));
      panels[i].setAttribute('role', 'tabpanel'); panels[i].setAttribute('aria-labelledby', idOf(b)); panels[i].tabIndex = 0;
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        const last = buttons.length - 1;
        const go = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
        if (go !== undefined) { e.preventDefault(); select(go, true); }
      });
    });
    select(Math.max(0, buttons.findIndex((b) => b.getAttribute('aria-selected') === 'true')));
    const watch = new ResizeObserver(move);
    buttons.forEach((b) => watch.observe(b));
    requestAnimationFrame(() => requestAnimationFrame(() => row.toggleAttribute('data-ready', true)));
    group.refresh = move;
  }

  /* ---------- data-search="id": filters the rows (tbody tr, li or [data-find]) inside that element, and marks the matching letters. ---------- */
  function search(field) {
    const input = field.querySelector('input');
    const place = document.getElementById(field.dataset.search);
    const nothing = document.querySelector(`[data-nothing-for="${field.dataset.search}"]`);
    const found = make('span', { className: 'found' });
    found.setAttribute('role', 'status');
    const clear = make('button', { type: 'button', className: 'icon', innerHTML: cross });
    field.append(found, clear);
    const run = () => {
      const q = input.value.trim().toLowerCase();
      const named = [...place.querySelectorAll('[data-find]')]; /* rows that are named; otherwise every table row or list item */
      const rows = named.length ? named : [...place.querySelectorAll('tbody tr, li')].filter((r) => !r.closest('[data-menu]'));
      place.hidden = false; /* text inside something hidden can't be found */
      field.toggleAttribute('data-filled', input.value !== '');
      clear.setAttribute('aria-label', word('Clear search', '清除搜索'));
      const marks = [];
      let count = 0;
      for (const row of rows) {
        row.hidden = false;
        if (!q) { count++; continue; }
        const walk = document.createTreeWalker(row.querySelector('[data-find-in]') || row, NodeFilter.SHOW_TEXT, (n) => (n.parentElement.closest('[data-menu]') || !n.parentElement.checkVisibility() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT));
        let hit = (row.dataset.find || '').toLowerCase().includes(q); /* other names for the same thing */
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          const text = n.data.toLowerCase();
          for (let i = text.indexOf(q); i >= 0; i = text.indexOf(q, i + q.length)) {
            hit = true;
            const range = new Range(); range.setStart(n, i); range.setEnd(n, i + q.length); marks.push(range);
          }
        }
        row.hidden = !hit;
        if (hit) count++;
      }
      if (window.Highlight && CSS.highlights) { if (q) CSS.highlights.set('endless-found', new Highlight(...marks)); else CSS.highlights.delete('endless-found'); }
      found.textContent = q ? word(`${count} of ${rows.length}`, `${count} / ${rows.length}`) : '';
      place.hidden = q !== '' && count === 0;
      if (nothing) { nothing.hidden = count > 0 || rows.length === 0; /* an empty list needs its own words, see docs/parts.md */ nothing.querySelectorAll('[data-query]').forEach((el) => { el.textContent = input.value.trim(); }); }
    };
    const reset = () => { input.value = ''; run(); input.focus(); };
    input.addEventListener('input', run);
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { e.preventDefault(); reset(); } });
    clear.addEventListener('click', reset);
    nothing?.addEventListener('click', (e) => e.target.closest('[data-clear]') && reset());
    field.refresh = run;
    run();
  }

  /* ---------- data-sort on a table: header buttons sort by data-value, or by text. ---------- */
  function sort(table) {
    const heads = [...table.querySelectorAll('thead th')];
    const order = () => {
      const i = heads.findIndex((h) => h.hasAttribute('aria-sort'));
      if (i < 0) return;
      const down = heads[i].getAttribute('aria-sort') === 'descending' ? -1 : 1;
      const value = (row) => row.cells[i].dataset.value ?? row.cells[i].innerText.trim();
      const rows = [...table.tBodies[0].rows].sort((a, b) => down * String(value(a)).localeCompare(String(value(b)), document.documentElement.lang, { numeric: true }));
      table.tBodies[0].append(...rows);
    };
    heads.forEach((h) => h.querySelector('button')?.addEventListener('click', () => {
      const now = h.getAttribute('aria-sort');
      heads.forEach((x) => x.removeAttribute('aria-sort'));
      h.setAttribute('aria-sort', now === 'descending' ? 'ascending' : now === 'ascending' ? 'descending' : h.dataset.first || 'ascending');
      order();
    }));
    table.refresh = order;
    order();
  }

  /* ---------- Flags name the icons. After the first one, the next appear at once. ---------- */
  const flag = make('div', { className: 'flag', popover: 'manual' });
  flag.setAttribute('aria-hidden', 'true');
  let wait, lastSeen = 0;
  const lower = () => { clearTimeout(wait); if (flag.matches(':popover-open')) { flag.hidePopover(); lastSeen = Date.now(); } };
  const raise = (el) => {
    if (!el.isConnected || el.getAttribute('aria-expanded') === 'true') return;
    if (!flag.isConnected) document.body.append(flag);
    flag.textContent = el.dataset.flag || el.getAttribute('aria-label');
    if (flag.matches(':popover-open')) flag.hidePopover();
    flag.showPopover();
    const box = el.getBoundingClientRect(), x = box.left + box.width / 2;
    const left = x + flag.offsetWidth > document.documentElement.clientWidth - 8;
    const below = box.top < flag.offsetHeight + 20;
    flag.toggleAttribute('data-left', left); flag.toggleAttribute('data-below', below);
    flag.style.left = (left ? x - flag.offsetWidth : x) + 'px';
    flag.style.top = (below ? box.bottom + 8 : box.top - flag.offsetHeight - 6) + 'px';
  };
  const named = (e) => e.target.closest?.('.icon[aria-label], [data-flag]');
  document.addEventListener('pointerover', (e) => {
    const el = named(e);
    if (!el) return lower();
    if (e.pointerType !== 'mouse' || el.contains(e.relatedTarget)) return;
    lower();
    wait = setTimeout(() => raise(el), Date.now() - lastSeen < 500 ? 0 : 450);
  });
  document.addEventListener('focusin', (e) => { lower(); const el = named(e); if (el?.matches(':focus-visible')) raise(el); });
  for (const type of ['focusout', 'pointerdown', 'keydown']) document.addEventListener(type, lower, true);
  addEventListener('scroll', lower, { passive: true, capture: true });

  Object.assign(kinds, { menu, tabs, search, sort });
  Object.assign(Endless, { open, notice });
  Endless.controls();
})();
