# Endless

A bilingual design base (English and Simplified Chinese) for the owner's future projects.

## Read first
1. `DESIGN.md`: the look and the rules
2. `docs/type.md`: before touching fonts or text
3. `docs/colors.md`: before choosing or making colors
4. `docs/controls.md`: before adding any button, field or choice
5. `docs/parts.md`: before adding a window, menu, notice, tabs, switch, search, table or photo
6. `docs/themes.md`: before making a theme
7. `docs/site.md`: before changing the website

## Rules
- Use token names from `tokens/base.css`. No raw colors, sizes or font names in components.
- Every screen works in English and Chinese. Write both; do not machine-translate word for word.
- The base is universal. Project styles go in a theme, never into the base.
- Use the controls and parts in `components/`. No rounded corners, and no control drawn by the browser, open or closed.
- The first view of a page says one thing: one message, one main button, one picture. Never open with a wall of components.
- If none of our styles fit, make another: `docs/themes.md`. The person's wishes come before our taste.
- When starting a project, offer choices for all three: font set, color set and button style. Use one of each.
- Offer more than one font set. For technology, consider `neox` and `plex`.
- NeoX is copyright X Academy (https://xacademy.cc). Credit and link it. Never copy its files into a repository or publish them without their permission.
- The website is public at https://aoody743.github.io/endless-components/. A push to `main` publishes it, so push only when the owner asks.
- If you change a value, change `DESIGN.md` and `tokens/base.css` together.

## Before you finish
```
npm run sample         rebuilds index.html from sample/page.html
npm run site           rebuilds the website in site/dist
npm run check          tokens, contrast, banned styles and controls, website links
npm run lint:design    DESIGN.md format
npm run preview        then open http://127.0.0.1:4743/
```
Look at the page in both languages, light and dark, and at 360px wide.
