# Parts

Files: `components/parts.css` and `components/parts.js`. Load them after the controls. No dependencies. All of them work together in the dive log on `sample/page.html`: search, open a menu, edit, delete, undo.

```html
<link rel="stylesheet" href="components/parts.css">
<script src="components/controls.js"></script>
<script src="components/parts.js"></script>
```

Call `Endless.controls(root)` after adding markup with a `data-` attribute, and `Endless.refresh(root)` after changing rows or text inside it.

## The idea

Parts follow the controls: lines, type and water. Each one has a small physical reason for its shape.

| Part | Use it for | What it does |
|---|---|---|
| Tide | A task or question that must be finished first | Rises from the bottom like water; the page behind goes under |
| Menu | Things to do with one item | A square list; deleting is last, under a dark line |
| Notice | Telling a person that something just happened | Floats up; its line drains as time runs out |
| Message | Something to know, where it matters | Two lines with a colored title between them |
| Tabs | 2 to 5 views of the same thing | The line sags under the chosen word |
| Switch | A setting that acts at once | A lever that closes a circuit |
| Flag | The name of an icon button | A small flag on a pole planted in the icon |
| Search | Finding a row in a list | The handle of the glass runs into the line |
| Table | Rows with the same facts | The sorted column carries the accent line |
| Plate | A photo with a caption | A line ties the words to the picture |

## Choosing

- **Delete one thing:** don't ask first. Delete it and offer Undo in a notice.
- **Delete many things, or something that can't come back:** ask in a tide. Name what will be lost. The buttons say what they do ("Clear the log", "Keep it"), never "OK" or "Yes". Focus starts on the safe one.
- **Switch or tick:** a switch acts at once. A tick waits for a Save button.
- **Notice or message:** a notice leaves by itself, so never put anything there that a person must read. Errors in a form go beside the field.
- **Tabs or choice line:** tabs change what you are looking at. A choice line changes a value.

## Markup

Write every text in both languages. The examples show one to stay short.

### Tide

```html
<dialog class="tide" id="ask" aria-labelledby="ask-title">
  <form class="tide-body" method="dialog">
    <h2 id="ask-title">Clear the whole log?</h2>
    <div>
      <p class="say">Every dive in this list will be deleted. This can’t be undone.</p>
      <div class="tide-actions">
        <button class="action danger" value="clear"><span>Clear the log</span></button>
        <button class="quiet" value="" autofocus>Keep it</button>
      </div>
    </div>
  </form>
</dialog>
```

```js
if (await Endless.open(dialog) === 'clear') { … }   // '' when closed, cancelled or Escape
```

Any button with `data-opens="id"` opens a tide. Give a Cancel button `formnovalidate` when the form has required fields. Add `viewer` to show one picture. Never open a tide from a tide.

For a field that must be filled, use `required` with `data-en-missing` and `data-zh-missing`. The words appear under the field, not in a browser bubble.

### Menu

```html
<span class="menu-of" data-menu data-align="end">
  <button class="icon" aria-label="Actions for The wreck" data-flag="Actions">…</button>
  <ul>
    <li><button value="edit"><span>Edit</span></button></li>
    <li><button value="delete" class="danger"><span>Delete</span></button></li>
  </ul>
</span>
```

It sends a `choose` event with the value in `event.detail`. `data-align="end"` lines it up with the right side of its button. `<span class="note">` after the name adds a short note.

### Notice

```js
Endless.notice({ text: 'Deleted “The wreck”.', action: 'Undo', run: restore });
Endless.notice({ text: 'Couldn’t save. Check your connection.', tone: 'danger' });
```

It stays 5 seconds, or 9 with a button. Pointing at it or moving into it stops the clock. At most three show at once, and the same news twice is one notice. Set `--notice-bottom` when a bar sits at the bottom of the screen.

### Message

```html
<p class="message" data-tone="warn"><strong>Leave by 3 pm</strong><span>The tide turns then.</span></p>
```

Tones: none, `good`, `warn`, `danger`. The words must carry the meaning without the color.

### Tabs

```html
<div data-tabs>
  <div class="tabs" aria-label="Dive details"><button>Conditions</button><button>Gear</button></div>
  <div>…</div>
  <div hidden>…</div>
</div>
```

One panel for each button, in the same order. Keep the names to one or two words so they fit on a phone.

### Switch

```html
<label class="switch">
  <span><b>Show depth in feet</b><small>Changes the list right away</small></span>
  <span class="state" aria-hidden="true"><span class="on">On</span><span class="off">Off</span></span>
  <input type="checkbox" role="switch">
</label>
```

The name says what is true when it is on. Always keep the On and Off words.

### Flag

Every `.icon` with an `aria-label` gets one. Use `data-flag` for a shorter text, or to name something that isn't an icon button. Phones have no pointer to hover with, so a flag must never hold anything a person needs.

### Search and table

```html
<div class="search" data-search="table"><svg>…</svg><input type="search" aria-label="Search dives" placeholder="Search dives"></div>
<table class="table" id="table" data-sort>
  <thead><tr><th scope="col"><button>Place</button></th><th scope="col" aria-sort="descending" data-first="descending"><button>Date</button></th></tr></thead>
  <tbody><tr><td class="main">The wreck</td><td class="soft" data-value="2026-07-27">2026.07.27</td></tr></tbody>
</table>
<p class="nothing" data-nothing-for="table" hidden>No dive matches “<span data-query></span>”. <button class="quiet" data-clear>Show all</button></p>
```

- On a phone each row becomes a name with its facts below. Give the name cell `main`. A last column with only an icon button or a menu stays on the right; its heading is an `.sr` name.
- Search works on table rows, list items, or anything marked `data-find`. Put other names people might type in it: `data-find="dialog popup 弹窗"`. `data-find-in` limits the search to one part of a row.
- When nothing matches, say so and give a next step. Look at that state on the page: it sits where the results were, at the same width.
- `data-value` is what a column sorts by. `data-first="descending"` puts the newest or largest first.
- `.main` is the name of the row, `.soft` a fact of less weight. `.plumb` with `--v` from 0 to 1 hangs a line as long as the amount.
- On a phone each row becomes two lines: the name, then the facts. The last cell stays at the right for a menu.
- After rebuilding rows, put focus back: on the same row after an edit, on the next one after a delete.
- An empty list needs its own words and a way to begin. That is not the same as finding nothing.

### Plate

```html
<figure class="plate beside">
  <button class="look" data-opens="viewer" aria-label="See the photo larger"><img src="…" alt="…"></button>
  <figcaption>The hatch at 14 m. The pink is alive; the paint is long gone.</figcaption>
</figure>
```

`beside` puts the words in the left margin on wide screens; set `--beside` to the width of that column. The caption says something the photo can't.

## Browsers

Built for current Chrome, Edge, Safari and Firefox. Where a browser lacks a newer feature, only the movement or the letter marks in search results are lost.
