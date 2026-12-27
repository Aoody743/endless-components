# Type in English and Chinese

## Font sets

| Set | For | English | Chinese | License |
|---|---|---|---|---|
| `sea` | Essays, photos, personal sites. The default | Fraunces, Crimson Pro, Figtree | Noto Serif SC, Noto Sans SC | Open (OFL) |
| `neox` | Technology, hardware, clubs, dashboards | NeoX Display, Text, Mono | NeoX Display, Text | Not confirmed, see below |
| `plex` | Technology, tools and everyday apps, when anyone must be able to use it | IBM Plex Sans, Mono | IBM Plex Sans SC | Open (OFL) |
| `poster` | Events, clubs, food, shops | Smiley Sans (titles), Familjen Grotesk | Smiley Sans 得意黑 (titles), Noto Sans SC | Open (OFL) |
| `letter` | Notes, invitations, short personal writing | Newsreader, Figtree | Zhuque Fangsong (titles), light Noto Serif SC, Noto Sans SC | Open (OFL) |

Use one set per project. Load only that set's file and put its name on the root element:

```html
<html lang="zh-Hans" data-type="plex">
```

## How the two languages are matched

**Size.** Each English face is scaled with `size-adjust` until its lowercase height equals the English letters drawn inside the Chinese font. Crimson Pro is small for its size (0.42 against 0.51), so it is scaled to 121%. This is why both languages can use 18px.

**Weight.** Scaling makes strokes thicker, so English looks too bold inside Chinese. In the `sea` set, Chinese text uses Crimson Pro at weight 340, whose stroke matches Noto Serif SC at 400. English on its own stays at 480.

**Size of use.** Zhuque Fangsong in the `letter` set has thin, brushed strokes. It is for titles, so the text below it uses Noto Serif SC at weight 340. The font is still a preview release, so check rare characters.

**One hand.** In the `poster` set, Smiley Sans (得意黑) draws the titles in both languages. It is narrow, leans forward and has one weight: never make it bold, and never use it for long text.

**Punctuation.** English and Chinese share the same codes for “ ” ‘ ’ — and …, but Chinese needs them full width. Under `lang="zh-Hans"` a tiny font with only those marks comes first. NeoX has the opposite problem, so its English stack starts with Plex punctuation.

**Spacing.** `text-autospace` adds the small gap between Chinese and English or numbers in Chrome 140+, Safari 18.4+ and Firefox 145+. Do not type spaces by hand to imitate it.

**Emphasis.** `<em>` in Chinese becomes dots under the characters. Titles of works use 《》, not italics.

## Settings

| | English | Chinese |
|---|---|---|
| Reading size | 18px | 18px |
| Reading line height | 1.8 | 1.95 |
| Reading column | 648px | 648px |
| Letter spacing, reading | 0 | 0.02em |
| Letter spacing, titles | -0.02em | 0.02em |
| Largest title | up to 112px | up to 92px |
| Interface text | 15px, line height 1.45 | 15px, line height 1.6 |

## Rules for code

- Set `lang` on the root, and again on any passage in the other language. Everything above depends on it.
- Put the class `type-read`, `type-title`, `type-ui` or `type-data` on text that may contain a passage in the other language. Without it, the passage keeps the wrong punctuation.
- Put quotation marks outside the inner `lang` span, so they follow the sentence around them.
- Use `lang="zh-Hans"` for Simplified Chinese. Traditional Chinese needs its own fonts and is not covered yet.
- Never use `text-transform: uppercase` or `font-style: italic` as the only signal. Neither exists in Chinese.
- Join numbers and units with a no-break space: `14.2&nbsp;m`.
- Serve fonts from the site itself. Font services may be slow or blocked for readers in mainland China.
- The Chinese packages are large in total but split into about 100 parts. The browser downloads only the parts a page uses, so keep the split CSS and do not preload it.

## NeoX

NeoX Display and Text 1.4 hold 20,941 Chinese characters and English in one design, which makes them a natural bilingual pair. NeoX Mono has no Chinese; Chinese inside data falls back to NeoX Text.

NeoX is copyright [X Academy](https://xacademy.cc), as the owner of this project said. The files say "All rights reserved" (X Fusor Design Labs, 2022) and no license to redistribute them was found. A credit and a link are not permission to publish the files. So:

- `fonts/neox.css` uses the copy installed on the computer. Visitors without it see Plex.
- Wherever NeoX is offered, credit X Academy and link to https://xacademy.cc.
- Do not put NeoX files in this project or any public repository.
- To serve NeoX from a site, first get written permission or a license that allows web use, then keep a copy of it beside the fonts.
