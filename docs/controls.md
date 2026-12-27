# Controls

Files: `components/controls.css`, `components/buttons.css` and `components/controls.js`. Icons are in `components/icons/`. No dependencies. Working examples of everything here are in `sample/page.html`. Windows, menus, notices, tabs, switches, search, tables and photos are in `docs/parts.md`.

## The idea

Controls are drawn with lines, type and water. There are no rounded corners and no outlined boxes.

- **A line marks what is chosen.** The selected option, the current theme and the field being edited all get the same accent line.
- **The main button shows what is happening.** Water rises in it by default; each button style has its own way of doing this.
- **Values use the reading or title face.** Labels are small; what a person enters is large. A form should look like a filled page, not a settings panel.
- **Nothing comes from the browser's own look.** That includes what appears after a click: lists, calendars and number arrows.

## Which one to use

| Need | Use |
|---|---|
| The one main thing to do in a view | `.action` |
| Any other button | `.quiet` |
| Pick one of 2 to 4 short options | choice line |
| Pick one of 5 or more, or options that need a note | `data-pick` |
| A date | `data-date` |
| An amount in a known range | `data-ruler` |
| An exact number with no natural range | `.write` with `inputmode="decimal"` |
| Yes or no | `.tick` |

Never use two `.action` buttons in one view. Never use `<select>`, `type="date"` or `type="number"`.

## Markup

```html
<button class="action" type="submit"><span>Save dive</span><span class="done" aria-hidden="true">Saved</span></button>
<button class="quiet" type="button">Start over</button>
```

`Endless.done(button)` shows the second label for about two seconds. Also put the message in a `role="status"` element for screen readers.

```html
<fieldset data-choices class="choices" aria-label="Current">
  <label><input type="radio" name="current" value="still" checked><span>Still</span></label>
  <label><input type="radio" name="current" value="strong"><span>Strong</span></label>
</fieldset>

<div class="field">
  <label class="field-label" for="site">Place</label>
  <input class="write" id="site" type="text" aria-describedby="site-hint">
  <p class="hint" id="site-hint" data-tone="danger"></p>
</div>

<div class="field" data-pick>
  <span class="field-label">What you wore</span>
  <input type="hidden" name="suit" value="3">
  <ul>
    <li data-value="3"><span class="name">3 mm wetsuit</span><span class="note">24–28 °C</span></li>
    <li data-value="dry"><span class="name">Drysuit</span><span class="note">Below 10 °C</span></li>
  </ul>
</div>

<div class="field" data-date data-max="today">
  <span class="field-label">Date</span>
  <input type="hidden" name="date">
</div>

<div class="ruler" data-ruler data-min="0" data-max="40" data-step="0.1" data-minor="1" data-major="10" data-limit="18">
  <label class="field-label" for="depth">Deepest point</label>
  <p class="ruler-value"><input id="depth" type="text" inputmode="decimal" value="12.0"><span>m</span></p>
</div>

<label class="tick"><input type="checkbox"><span>I have photos to add later</span></label>
```

Controls on the page start by themselves. After adding markup later, call `Endless.controls(root)`. After changing a value from code, call `Endless.refresh(root)`.

Pick, date and choice line report through a normal `change` event. The ruler sends a `ruler` event with the number in `event.detail`. `data-limit` is optional: past it, the ruler turns to the warning color, and the page must say why in words.

## Keyboard

| Control | Keys |
|---|---|
| Choice line | Arrows |
| Pick | Arrows, Home, End, first letters, Enter, Escape |
| Date | Arrows by day and week, Page Up and Page Down by month, Enter, Escape |
| Ruler | Arrows. In the number: up and down by one tick, with Shift by one large tick |

## Both languages

The calendar follows the page's `lang`: Chinese weeks start on Monday, US English weeks on Sunday. Text inside options can be any markup, so put both languages there if the page switches live.

## Button styles

A project picks one style for its main buttons and keeps it. Put the name on the root element:

```html
<html data-button="brush">
```

| Style | Feels | Suits | While working |
|---|---|---|---|
| `water` | Calm, a little alive. The default | Anything | Waves pass at half height |
| `seal` | Handmade | Chinese-led pages, crafts, clubs | The ink soaks in and fades |
| `brush` | Expressive | Portfolios, events, posters | The stroke is painted again |
| `line` | Editorial | Essays, photo sites, quiet pages | The line leaves and returns |
| `gauge` | Technical | Tools, hardware, the `neox` and `plex` fonts | The ticks sweep across |

The brush and seal edges are drawn by `scripts/make-shapes.py`. Change its seed for a different hand.

A style must have its own rest, hover, press, working and done states. If a new one only changes the color or the corners, it is not a new style.

## Button kinds

Every style has these. Add the class or attribute to the same markup.

| Kind | How |
|---|---|
| Small | `class="action small"` |
| Deletes something | `class="action danger"` on the final button, `class="quiet danger"` on the one that leads to it |
| Working | `Endless.busy(button)`, then `Endless.busy(button, false)`. Give the button a `<span class="busy">Saving</span>` |
| Done | `Endless.done(button)` |
| Unavailable | `disabled`. Say why next to it |
| Icon only | `<button class="icon" aria-label="Edit">` around an SVG. Use it only when the mark is well known |

A working button keeps its size and ignores more clicks.

## Lists and calendars that open

- **The arrow tells the truth.** Closed, it points to where the panel will appear. Open, it points back.
- A field opens down. If there is no room, the page scrolls to make some. Only at the very end of a page does it flip up, and its arrow flips with it.
- In a bar at the bottom of the screen, add `data-side="up"` to the field. The arrow then points up from the start.
- Opened down, the panel hangs from the field's own accent line, so the two read as one piece.
- A long list scrolls inside itself. It never runs off the screen.
- Leave room for a fixed bar with `scroll-padding-bottom` on `html`.

## Small rules that are easy to miss

- **The chosen line goes under its word, everywhere.** Above the word, it looks as if it belongs to the row above.
- **Anything that can be pressed looks different when pressed**, even while the mouse is already on it.
- **A message must not move the thing being dragged.** The ruler's message sits beside its number.
- **Time:** press 140ms, lists and calendars 220ms to open and 140ms to close, sliding lines 300ms or less. Only the water is slower, at 650ms. Opening with the keyboard has no animation.
- **Hover effects** go inside `@media (hover: hover)`, so they do not stick after a tap.

## Making a new control

1. Ask what the thing looks like in the real world: a gauge, a tide table, a pen mark on a form.
2. Draw it with a line, a value and at most one accent.
3. Design the open, focused, wrong and finished states before the resting one.
4. If it would look the same in any other product, start again.
