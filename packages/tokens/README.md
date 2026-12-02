# Tokens

`tokens.json` is the **single source of truth**. Tokens Studio reads and writes it ("File" mode).
Do not edit the files in `dist/` by hand: they are generated.

## Layers

| Set | Contents | Rule |
|---|---|---|
| `reference` | Raw values (color ramps, 4 px scale, sizes) | Never used directly in components |
| `system` | Meaning (`color.text.default`, `space.inset.md`) | Points only to `reference` |
| `component` | Decisions specific to one component (`button.primary.background`) | Points only to `system` |

Tokens Studio set states: `reference` as *Source*, `system` and `component` as *Enabled*.

## Commands

```
npm run build   # dist/dtcg-2025.10/, dist/tokens.resolved.json, dist/modes.json and css/tokens.css
npm run check   # WCAG 2.2 contrast of the color pairs, in every mode (writes dist/contrast.json)
npm run docs    # docs/foundations/*.md and docs/foundations.json, generated from tokens.json
npm test        # all three; fails on a broken alias, a failing pair or an undefined CSS variable
```

Requires Node 20 or later (CI uses 22). Dependency: Style Dictionary 5.

## Generated documentation

`npm test` regenerates `docs/foundations/` at the repository root (colors with default and tv values and every contrast result, typography, spacing and layout) and `packages/tokens/docs/foundations.json`, which Storybook's Foundations pages read. The Checks workflow fails if these files do not match `tokens.json`, so they are never out of date.

Counts: 90 reference, 123 system and 99 component tokens. Figma shows 88, 114 and 84 variables because composite typography tokens become text styles, not variables.

## When to create a component token

Only when the component makes its own decision: a size, a padding, a variant color (Primary, Secondary, Tag success).
If the component uses the same value with the same meaning as system, it uses the system variable directly.
Examples: field background → `color.surface.default`; control border → `color.border.control`; focus → `focus.ring.color`; disabled → `color.action.disabled.*`; minimum height → `size.target-min`.
Why: every extra variable is one more option for designers and for the Figma agent, and more text the agent reads on every task.

Create a variable only when the value is shared by more than one component or screen. A value used once stays fixed in that component and is listed as an exception in `docs/next-improvements.md`.

Token descriptions are 8 words at most. Details go in this file.

## Borders and fixed sizes (v14)

- `border.width.default` (1 px) for panels, fields, dividers and table rows; `border.width.strong` (2 px) for controls, selected states and emphasis. Component `*.border-width` tokens point to these, never to `reference`.
- Focus rings use `focus.ring.width`, not a border width.
- `size.media.xs/sm/md/lg` (40, 56, 160, 240): covers and images. `size.track` (4): progress and volume. `size.row` (48): data rows. `size.dot` (12): radio dot.
- `layout.card-min-width` (288): smallest usable card (320 px screen minus margins, WCAG 1.4.10). `layout.sidebar-width` (224): side columns (filters, app navigation, "On this page").
- Values outside the 4 px scale live in `reference.dimension.*` and are used only through system or component tokens.
- Padding 0 has no variable: leave it unbound.
- Not tokenized on purpose: media query breakpoints in CSS (`@media` cannot read variables; the values match `layout.breakpoint.*`).

## Usage rules that cannot be inferred from the values

- `color.text.muted` (#6B6B6B) is not used on primary 100 or darker (4.05:1); use `color.text.brand`.
- `color.border.subtle` (#DDDDDD, 1.36:1) is decorative only; controls use `color.border.control`.
- `color.feedback.warning.solid` (#F5A623) is never the only indicator.
- Disabled tokens are exempt from contrast requirements (WCAG 1.4.3).
- `neutral.600` is 5.33:1 on white and 4.05:1 on primary 100, so it is not used as text on primary 100 or darker.
- `warning.500` is 2.03:1 on white: fill only, with dark text on top (7.75:1).
- Line height as a percentage (125%, 150%): Figma reads a unitless number as pixels. WCAG 1.4.12 requires tolerating 1.5.
- `size.target-min` (44 px) is a system decision: WCAG 2.2 AA requires 24 px, AAA 44 px.
- Error border of 2 px on fields (normal is 1 px), so errors do not rely on color alone. If sizes are added, each size defines its own width.
- Focus ring: 2 px wide, 2 px offset. Radius: `focus.ring.radius` on controls (6 + 4 px) and `focus.ring.radius-container` on containers such as Card (2 + 4 px).
- Clickable card: the title link is stretched over the whole card; buttons inside stay above it. Never wrap the card in a link that contains buttons. Source: https://inclusive-components.design/cards/

## CSS variables

`npm run build` writes `css/tokens.css` with Style Dictionary (`scripts/build-css.mjs`). The file is generated: edit `tokens.json`, never the CSS.

- One variable per token, same path as in Figma: `color/text/default` → `--color-text-default`.
- Aliases stay as `var(--…)`, so the layers survive: `--button-radius: var(--radius-control)`.
- Typography tokens are a `font` shorthand: `font: var(--typography-body)`. Letter spacing is 0 in every style and is not emitted.
- Line height is unitless in CSS (`150%` in `tokens.json` → `1.5`).
- The build fails if a variable points to one that does not exist.

Use system variables in pages and component variables inside their component. Do not use reference variables in components.

## Modes (TV)

A mode gives the same token another value. Components do not change: they keep using the same variable names.

- A token stores its mode value in `$extensions.modes`, next to the default value:
  `"default": { "$value": "{color.neutral.0}", "$extensions": { "modes": { "tv": "{color.neutral-alpha.8}" } } }`
- `tv` is a dark mode for television: navy gradient background (`color.surface.page-start` → `page-end`), translucent "glass" surfaces (`color.surface.default`), light text and a white focus ring. `effect.blur.surface` is the background blur behind surfaces (0 by default, 24px in `tv`).
- **CSS:** `css/tokens.css` has a `[data-theme="tv"]` block with the overrides. Set `data-theme="tv"` on the root element or on any section (the title band and the product hero use it on one block).
- In CSS a `var()` is resolved where it is declared, so tokens that point at an overridden token (for example `--button-primary-background`) are declared again inside the `[data-theme]` block. The build does this automatically; without it, components inside a tv section would keep the default colors.
- **Figma:** Tokens Studio (free plan) exports only the default mode. The `tv` mode of the `system` collection is written by a script from `dist/modes.json`. Never edit mode values by hand in Figma.
- **Contrast:** `npm test` checks every pair in each mode. Translucent colors are flattened over the lightest background of the mode.

## Glass surfaces

- `color.surface.glass`: raised panels (cards, charts, summaries). White at 75% in the default mode, white at 8% in `tv`.
- Page background: gray gradient from `color.surface.page-start` (neutral 100) to `color.surface.page-end` (neutral 300). In `tv`, navy.
- Effect in Figma: the native **Glass** effect (radius 40, refraction 0.6, depth 15, light -45° at 0.8, dispersion 0.15, splay 0.4). The Plugin API cannot bind Glass to a variable, so these values are fixed in the components. In CSS, approximate it with `backdrop-filter: blur(var(--effect-blur-surface))`.
- Border: 1px `color.border.subtle`.
- No decorative shapes behind glass.
- Do not use glass behind forms or long text; use `color.surface.default` there.

## Title band

- `color.surface.band`: navy band for the page title and product hero. Always set its frame to `tv` mode so text, links, buttons and focus inside it switch to their dark versions.
- Contrast for the band is checked only in `tv` mode.

## Known gaps

- **Scopes:** every Figma variable uses "All scopes", so every picker shows every variable. Tokens Studio 2.11+ can sync scopes; planned: scopes per group set in `tokens.json` so exports keep them.
- **Hidden reference (done, 17 November):** all reference variables are hidden from publishing, so other files see only system and component variables. Tested first with `color/neutral/300`: aliases keep working in other files and a Tokens Studio export keeps the setting. Tokens Studio does not document this setting, so it is set in Figma; check it after every export that creates reference variables.
- **Motion tokens** are proposed in `docs/motion.md`, not yet in `tokens.json`.
- **Single-use variables:** `bar-chart.height`, `title-band.control-width` and `size.dot` were created before the shared-only rule. See `docs/next-improvements.md`.
