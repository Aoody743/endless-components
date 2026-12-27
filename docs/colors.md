# Colors

A color set has 13 colors, each written twice: once for light and once for dark. Pick one set for a project. Load its file and put its name on the root element:

```html
<html data-color="kelp">
```

| Set | Light | Dark | Good for |
|---|---|---|---|
| `deep` | White, deep teal | Shallow teal water | The default |
| `coral` | White, coral pink-red | Navy water, pale coral | People, events, food |
| `kelp` | Pale green-white, olive | Green water, gold | Nature, notes |
| `sand` | Yellow sand, sea blue | Wet sand, pale blue | Travel, family, printed things |
| `ink` | White, thin ink | Ink stone, silver | Writing, portfolios, photos |
| `dusk` | Blue haze, burnt orange | Indigo, orange | Evenings, music, clubs |

Any color set works with any font set and any button style.

A color set changes only colors. A theme can also change spacing, and it has a signature of its own. When a project needs that, see `docs/themes.md`.

## Making another set

1. Start from a real place or material, not from a hue. Write where it comes from in the file's first comment.
2. Light and dark are two moments of the same place. Do not just invert one to get the other.
3. Choose the ground (`--bg`) and `--accent` first. They should not be two shades of one color unless that is the idea, as in `ink`.
4. Keep `--danger` clearly different from `--accent`. In `coral` it leans orange; in `dusk` it leans pink.
5. Set all 13 names. A missing one would quietly come from the default set.
6. Run `npm run check`. It measures contrast for text, controls, buttons and the filled state of buttons, in both modes.

Avoid cream with terracotta, near-black with neon green, and purple gradients. They say nothing about the subject.
