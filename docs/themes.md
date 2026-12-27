# Making a theme

The base stays universal. A theme is for one project and lives with that project.

## What to tell the AI

> Read AGENTS.md. Make a theme for ⟨who it is for and what they do⟩. It should feel ⟨two or three words⟩. Use the ⟨font set⟩ set, or choose one and say why.

## Three layers

**Fixed. A theme never changes these.**
- Contrast: 4.5:1 for text, 3:1 for control outlines
- Keyboard use and the visible focus ring
- Language rules in `tokens/base.css`: punctuation, spacing, emphasis, line height
- Reduced motion
- Token names

**Adjustable. A theme sets these on purpose.**
- All colors, in light and dark. Start from the nearest set in `colors/`
- Font set
- Button style (`data-button`)
- `--radius` (0 in the base) and `--row-pad`
- Rows or cards, if the content is really a set of separate objects
- How quick or slow motion feels

**Its own. Every theme needs exactly one.**
- A signature: one idea from the project's real world that no other theme has. A radio club has a tuning scale. A dive log has a depth line.

## Steps for the AI

1. Write down the subject, the audience and the signature before choosing any color.
2. Take colors from the subject's real materials. If the palette would suit any other project just as well, start again.
3. Choose the font set for the main task: reading, operating or both.
4. Copy `themes/template.css` to `themes/⟨name⟩.css`. Fill in the header comment. Delete lines that match the base.
5. Run `npm run check`. Fix the colors, never the checker.
6. Open the sample page with the theme. Look at it in English, Chinese, light, dark and at 360px.
7. Remove one decoration.

## Overriding a rule

A theme may break a "Don't" from DESIGN.md if the project truly calls for it. Say so in the header comment with a reason, and allow it for the checker:

```css
/* allow: uppercase — the club's printed logbook uses capital call signs */
```

Fixed rules cannot be overridden.
