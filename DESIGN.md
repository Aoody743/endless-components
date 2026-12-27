---
version: alpha
name: Endless
description: A calm, bilingual base for reading, tools and personal sites. English and Chinese are designed together, and themes are built from it.
colors:
  primary: "#0B5F73"
  light:
    bg: "#FFFFFF"
    surface: "#F4F7F7"
    text: "#111517"
    text-2: "#4A5558"
    muted: "#647073"
    line: "#E4E9EA"
    line-strong: "#7F8C8F"
    accent: "#0B5F73"
    on-accent: "#FFFFFF"
    selection: "#D5EEF0"
    good: "#2C6B4F"
    warn: "#7D5700"
    danger: "#B0382F"
  dark:
    bg: "#0B2F37"
    surface: "#10404A"
    text: "#E4F2F0"
    text-2: "#B5D3D1"
    muted: "#8DB6B6"
    line: "#1E4F59"
    line-strong: "#6E9A9C"
    accent: "#8FE3D6"
    on-accent: "#0B2F37"
    selection: "#1F5C66"
    good: "#9ADBB0"
    warn: "#F0C674"
    danger: "#FFB0A3"
typography:
  en:
    display: { fontFamily: Fraunces, fontSize: 112px, fontWeight: 640, lineHeight: 1, letterSpacing: -0.02em, fontVariation: "'SOFT' 100, 'WONK' 0" }
    title: { fontFamily: Fraunces, fontSize: 56px, fontWeight: 640, lineHeight: 1.1, letterSpacing: -0.02em }
    read: { fontFamily: Crimson Pro, fontSize: 18px, fontWeight: 480, lineHeight: 1.8 }
    ui: { fontFamily: Figtree, fontSize: 15px, fontWeight: 400, lineHeight: 1.45 }
    data: { fontFamily: IBM Plex Mono, fontSize: 13px, fontWeight: 400, lineHeight: 1.45 }
  zh:
    display: { fontFamily: Noto Serif SC, fontSize: 92px, fontWeight: 700, lineHeight: 1.2, letterSpacing: 0.02em }
    title: { fontFamily: Noto Serif SC, fontSize: 48px, fontWeight: 700, lineHeight: 1.3, letterSpacing: 0.02em }
    read: { fontFamily: Noto Serif SC, fontSize: 18px, fontWeight: 400, lineHeight: 1.95, letterSpacing: 0.02em }
    ui: { fontFamily: Noto Sans SC, fontSize: 15px, fontWeight: 400, lineHeight: 1.6 }
    data: { fontFamily: IBM Plex Mono, fontSize: 13px, fontWeight: 400, lineHeight: 1.6 }
rounded:
  control: 0px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 24px
  "6": 32px
  "7": 48px
  "8": 64px
  "9": 96px
  "10": 128px
motion:
  state-change: { duration: 200ms, delay: 0ms, timingFunction: ease-out }
  theme-change: { duration: 400ms, delay: 0ms, timingFunction: "cubic-bezier(0.65, 0, 0.35, 1)" }
  surface-enter: { duration: 800ms, delay: 0ms, timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }
components:
  action: { backgroundColor: "{colors.light.accent}", textColor: "{colors.light.on-accent}", rounded: "{rounded.control}", height: 64px, padding: 0 24px }
  quiet: { backgroundColor: "{colors.light.bg}", textColor: "{colors.light.text}", rounded: "{rounded.control}", height: 44px, padding: 0px }
  field: { backgroundColor: "{colors.light.bg}", textColor: "{colors.light.text}", rounded: "{rounded.control}", height: 48px, padding: 0px }
  notice: { backgroundColor: "{colors.light.text}", textColor: "{colors.light.bg}", rounded: "{rounded.control}", padding: 8px 24px }
  tide: { backgroundColor: "{colors.light.bg}", textColor: "{colors.light.text}", rounded: "{rounded.control}", padding: 48px 64px }
  row: { backgroundColor: "{colors.light.bg}", textColor: "{colors.light.text}", padding: 14px 0 }
---

# Endless

## Overview

Endless is one base design for many projects. It comes from Inspire Endless: technology, nature and the humanities, with the slow, buoyant calm of diving. It should feel light and alive, never flashy or heavy.

Readers use English and Chinese equally. A screen is finished only when both languages look intended.

Hierarchy comes from size and space. Boxes, borders and shadows are the last resort, not the first.

The first view says one thing: one message, one main button and one picture. A home page is there to make someone want the thing, not to list all of it.

Each page gets one memorable thing: a photo, a drawing, a number or a motion. Everything around it stays quiet.

- Type rules for both languages: `@docs/type.md`
- Making a theme: `@docs/themes.md`
- Token values used by code: `@tokens/base.css`

## Colors

White above the water, shallow teal in the dark, and one deep-sea accent.

That is `deep`, the default. There are five more sets: `coral`, `kelp`, `sand`, `ink` and `dusk`, in `colors/`. Pick one with `data-color` on the root element. `@docs/colors.md` says what each is for and how to make another.

- **Accent** marks links, the current item, the main action and focus. Nothing else.
- **Good, warn and danger** only report status, always with words. They are never decoration.
- **Line** separates content. **Line-strong** draws anything a person can operate, such as a field or a quiet button, because it meets 3:1 contrast.
- Photos bring the rest of the color. Do not tint them to match.

## Typography

Five roles: display, title, read, ui and data. Components use the role, never a font name.

English faces are scaled to match the Chinese ones, so both languages share an 18px reading size. Chinese gets more line height, slight letter spacing and no italics.

There are five font sets: `sea` (default), `neox`, `plex`, `poster` and `letter`. Pick one per project. `@docs/type.md` says when to use each.

## Layout

- 12 columns, 1200px at most, 24px gutters, side margins of `clamp(20px, 5vw, 64px)`.
- Reading text sits in a 648px column: about 36 Chinese characters or 70 English ones.
- Wide photos leave the reading column. The best one may run to the edge of the screen.
- Lists are rows with a thin line between them, not grids of cards.
- Text aligns to the left. Do not center a hero with two buttons under it.
- Let sections differ in shape and height according to what they hold.
- Nothing scrolls sideways at 360px.

## Elevation & Depth

Flat. Only things that float above the page, such as menus and dialogs, get a solid background and one dark line around them. No shadows and no frosted glass.

## Shapes

Everything is square. Controls are lines and solid areas, never rounded and never an outlined box.

## Motion & Micro-interaction

- Motion answers an action or shows a change of state. Color takes 200ms, lists open in 220ms, sliding lines take 300ms or less. Only the water in the main button is slower, at 650ms.
- A page may have one entrance: the first block rises 8px and fades in over 800ms.
- No parallax, no scroll hijacking, no animation on every item.
- With reduced motion on, everything still works and nothing moves.

## Voice & Content Strategy

- **Tone:** plain, warm and specific.
- **Capitalization:** sentence case everywhere in English.
- **Chinese is written, not translated.** Each version should read as if it came first. Meaning matches; sentences need not.
- **Buttons** name the result: "Save dive", "保存记录".
- **Errors** say what happened and how to fix it, next to the field.
- **Empty lists** say what belongs there and offer the first step.
- **Dates and units:** `2026.07.27`, `14.2 m`, `38 min`, the same in both languages when shown as data.

## Components

Controls are drawn with lines, type and water. A line marks what is chosen. The main button shows what is happening. `@docs/controls.md` has the full set, the markup and how to add one.

- **Action:** the one main button of a view, with its label at the left in the title face. It comes in five styles: `water` (default), `seal`, `brush`, `line` and `gauge`. A project picks one. The label itself changes to say it is working or done.
- **Quiet:** every other button. Words with a line under them.
- **Choice line:** two to four options, all visible on one line, with an accent mark that slides to the chosen one.
- **Field:** a line to write on. The value is 21px, larger than its label.
- **Pick and date:** our own list and calendar, square and solid. The arrow always points to where the panel will open.
- **Ruler:** a large number over a scale that can be dragged or typed into.
- **Tick:** a square with a pen mark that goes slightly past its edge.

Larger parts use the same lines and water. `@docs/parts.md` has the markup and when to use each.

- **Tide:** a window that rises from the bottom like water, with a wave for its edge. The page behind goes under. It lines up with the page's own columns.
- **Menu:** things to do with one item. Deleting is last, under a dark line.
- **Notice:** floats up after something happened, often with Undo. Its line drains as its time runs out.
- **Message:** something to know, set between two lines in the page.
- **Tabs:** large words on a line that sags under the chosen one.
- **Switch:** a lever that closes a circuit, with On or Off in words.
- **Flag:** the name of an icon, on a pole planted in it.
- **Search:** a magnifying glass whose handle becomes the line you write on.
- **Table:** rows on lines. Amounts can hang as plumb lines. On a phone each row becomes two lines.
- **Plate:** a photo tied to its caption by a line.

Not built yet: page header.

Every component must:

- read tokens only, with no raw colors or font names
- work by keyboard, with a visible 2px accent focus ring
- hold both languages without clipping; Chinese labels are shorter and taller, English ones longer
- have a touch area at least 44px high

## Do's and Don'ts

- Do test each screen in English, Chinese, light, dark and at 360px wide.
- Do use rows, space and type size before adding a box.
- Do give each page one signature element.
- Don't use rounded corners, pills, or a filled button next to an outlined one.
- Don't show any control the browser draws, including open lists, calendars and number arrows.
- Don't use purple gradients, gradient text, frosted glass or blurred blobs.
- Don't put small capital labels above headings, or change the color of one word in a heading.
- Don't use emoji or decorative icons.
- Don't add hover effects to things that cannot be clicked.
- Don't put an arrow on every link.
- Don't use italics for Chinese.
- Don't add a second accent color to a set. That is what themes are for.
- Don't ask before deleting one thing. Delete it and offer Undo.
- Don't mix button styles or color sets in one project.
