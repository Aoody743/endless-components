# The website

The home page is an advertisement: one message, then a few calm sections. Components, rules and code live on their own pages. Keep it that way. It is built into `site/dist/`. The public copy is https://aoody743.github.io/endless-components/: every push to `main` checks, builds and publishes it (`.github/workflows/site.yml`).

The picture on the home page is one line that turns into six components. It is `LINE` in `site/pages.mjs`: each piece starts and ends at height 210, so they join.

```
npm run site            builds site/dist
npm run site:preview    then open http://127.0.0.1:4744/
```

You can also open `site/dist/index.html` directly in a browser.

## Where things are

| File | What it holds |
|---|---|
| `site/components.mjs` | The 18 components: examples, when to use each, keys, the request for an AI |
| `site/data.mjs` | Styles, the nine principles, and names for color sets, fonts and buttons |
| `site/pages.mjs` | The pages |
| `site/kit.mjs` | Two languages, code boxes |
| `site/site.css`, `site/site.js` | Styles and behavior that only the website needs |
| `site/look.js` | Sets the look before the page is drawn |
| `site/build.mjs` | Puts it together and copies fonts and photos |

Never edit `site/dist/`. It is written again on every build.

## Adding something

- **A component:** add one entry to `COMPONENTS`. Its page, the list and the search follow. Write each example once, as a function of `x`: the live version and the code come from the same lines.
- **A color set or font set:** add the file as `docs/colors.md` or `docs/type.md` says, then one entry in `site/data.mjs`. A new font set also needs its name in `fontSheet()` in `site/build.mjs`.
- **A style:** add one entry to `STYLES`: a color set, a font set and a button. Six fit on one line; replace one before adding a seventh.
- **A principle:** add it to `PRINCIPLES`. It appears on the page and in every request people copy. Change the word "nine" too.
- **Search names:** when you add a component, add its other names to `FIND` in `site/data.mjs`.
- **Text:** `T('English', '中文')`. The build stops if one is missing.

## Rules

- The website uses only our own components. If it needs something new, make it a component first.
- NeoX is never copied into the site. People who have it installed see it; everyone else sees Plex.
- Club themes with their own identity stay out of the website.
- `npm run check` also checks the website: up to date, links, no paths from this computer, no NeoX files.
