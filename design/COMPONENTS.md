# MASS / Design system

The UI is built with **Mantine 9** (`@mantine/core`, `@mantine/charts`). Do not hand-roll
buttons, inputs, dialogs, cards, tables or navigation: use the Mantine component that already
exists, themed to the tokens below.

## Design principles

- Mobile-first; 390 x 844 px reference artboards; works from 320 px widths upward.
- Dark stone background, light readable type, pale lime accent.
- Almost-square edges (3 px), minimal elevation, no cards: sections are separated by a heading and
  spacing, not by a bordered box.
- Editorial serif for page headings; system sans-serif for data and controls.
- Strong hierarchy: most recent weight > total change / weekly rate > chart > history.
- No moral judgment about weight change: the same accent is used whether gaining or losing is
  intended. Red is for destructive actions only.
- Real semantics and 44 x 44 px minimum hit targets; labels on every input; focus is visible;
  reduced-motion is respected.

## Source of truth

| Layer | File | Notes |
| --- | --- | --- |
| Raw tokens | `design/tokens.css` | CSS variables (`--mass-*`), also for non-Mantine SVG/custom bits |
| Runtime variables | `src/styles/tokens.css` | Imported by `globals.css`; same values as `design/tokens.css` |
| Token values | `design/tokens.json` | Design-tool export; keep in sync with the CSS |
| Mantine theme | `src/theme.ts` | Colors, radius, fonts, heading sizes, dark-only variables |
| Global CSS | `src/styles/globals.css` | Layout column, chart SVG sizing, history-row, `sr-only`, motion guard |

`src/styles/tokens.css`, `src/theme.ts` and `design/tokens.css` hold the same palette. When a token
changes, change all three plus `design/tokens.json`.
Mantine is forced to the dark scheme; the app has no light mode.

## Token -> Mantine mapping

| Token | Value | Mantine usage |
| --- | --- | --- |
| `--mass-bg` | `#151917` | page background (`body`, AppShell header/footer) |
| `--mass-surface` | `#1d2420` | `--mantine-color-body` (Drawer, Modal, Paper) |
| `--mass-surface-raised` | `#252e28` | `--mantine-color-default` (default buttons, hover surfaces) |
| `--mass-border` | `#343d35` | `--mantine-color-default-border` and `dark.4` |
| `--mass-foreground` | `#f2f3eb` | `--mantine-color-text` and `dark.0` |
| `--mass-muted` | `#a0aba1` | `--mantine-color-dimmed` and `dark.3` |
| `--mass-soft` | `#77877a` | placeholders |
| `--mass-accent` | `#c5f17c` | `colors.mass.3`, primary filled buttons |
| `--mass-accent-ink` | `#172017` | contrast text on `mass` fills (`theme.black`, autoContrast) |
| `--mass-negative` | `#e9a49b` | error/destructive text (`red` outline) |
| `--mass-ui-font` | `system-ui, -apple-system, "Segoe UI", sans-serif` (OS face, no webfont) | `theme.fontFamily` |
| `--mass-editorial-font` | `Georgia, "Times New Roman", serif` | `theme.headings.fontFamily` |
| `--mass-corner-radius` | `3px` | `theme.defaultRadius: 'xs'` |
| `--mass-content-max` | `480px` | `.mass-column` |
| `--mass-page-gutter` | `27px` | `.mass-column` (20 px below 360 px) |
| `--mass-touch-target` | `44px` | explicit `h={44}` on nav/unit/period buttons |

## Component mapping

| UI piece | Mantine component |
| --- | --- |
| App shell, header, footer | `AppShell` + `AppShell.Header` + `AppShell.Main` + `AppShell.Footer` |
| Brand mark | `Group` + `Box` bars + `Text` (no custom logo CSS) |
| Settings action | `ActionIcon variant="default" size={44}` |
| Bottom navigation | `Group component="nav"` + `UnstyledButton` + `Button` for Add |
| Screen heading / eyebrow | `Title order={1}` / `Text size="xs" tt="uppercase" c="dimmed"` |
| Screen sections | `Title order={2}` + spacing (`mt="lg"`); denser groups use `size="h3"` |
| Stats | `SimpleGrid` + `Title order={2} size="h3"` + `Text` (`aria-live` on the value) |
| Period / unit selection | `Group role="group"` of `Button` with `aria-pressed` |
| Weight and date inputs | `TextInput` (`type="number"` / `type="date"`; native controls keep labels and dates) |
| Entry sheet | `Drawer position="bottom"` (role `dialog`, focus trap, focus return) |
| Confirmation dialogs | `Modal` (Cancel + destructive `Button variant="outline" color="red"`) |
| Inline notices and errors | `Alert` with `role="alert"` / `role="status"` |
| History rows | `UnstyledButton.history-row` with `aria-label="Edit entry YYYY-MM-DD"` |
| Trend chart | `LineChart` from `@mantine/charts` in the page flow |
| Chart data alternative | `Accordion` + `Table` (keyboard reachable, full ISO dates) |
| Links | `Button component="a"` or `Anchor`; never a raw `<a>` |

## Previews

`design/previews/*.png` and `design/contact-sheet.png` are generated from the shipped UI, not
hand-drawn. After a UI change run the e2e suite (it writes `e2e/screenshots/*.png`) and then
`python design/render_screens.py` (Pillow required). Keep the updated images in the same change.

## Rules for adding UI

1. Search Mantine first (`@mantine/core`, `@mantine/charts`); use the component with its
   built-in accessibility (labels, focus trap, `aria-*`).
2. Do not wrap a group of controls in a `Card` with a tiny caption. Give the section a
   `Title order={2}` heading and separate it with spacing; use `Card` only where a bordered,
   self-contained surface carries meaning (e.g. a modal-like panel).
3. Never write raw `<button>`, `<input>`, `<select>`, `<textarea>`, `<table>`, `<a>` or
   `<dialog>` in `src/**/*.tsx`. The only allowed raw graphics are SVG elements.
4. No new CSS files for components. Use theme values, style props (`p`, `c`, `bg`, `fz`, `h`),
   or `styles`/`classNames` on the Mantine component. `globals.css` is for app-wide layout only.
5. Colors come from the theme (`mass`, `dark`, `red`, `dimmed`); no hard-coded hex in components
   (SVG chart props may use `var(--mass-accent)`).
6. Every interactive element keeps a 44 px minimum target and a visible text label or
   `aria-label`.
7. Keep the existing test contracts: buttons stay `button`s (so `aria-pressed` buttons are used
   instead of radio-based controls), inputs keep their labels, and the entry sheet stays a
   `dialog`.

`src/styles/designSystem.test.ts` fails if a raw control appears. `src/styles/safeguards.test.ts`
checks the palette, 480 px column, chart fluidity, touch targets, focus, reduced motion, PWA
basics and no external fonts.

## Screen inventory

1. **Onboarding**: unit preference and optional first measurement; can be skipped.
2. **Overview**: latest measurement; selected-period total and weekly change; trend chart; latest
   entry.
3. **Log weight**: bottom `Drawer`, add and edit variants, replace confirmation.
4. **History**: entries grouped by month, newest first; tap a row to edit.
5. **Settings**: units, account/sync, CSV export, storage explanation, destructive actions.
6. **Overview empty state**: after setup without a measurement, or after clearing data.

## Layout rules

- Main content: `.mass-column` capped at 480 px, centered; 27 px gutters, 20 px below 360 px.
- AppShell header is 64 px; footer is 64 px plus `env(safe-area-inset-bottom)`.
- Content keeps 24 px + safe-area bottom padding, so nothing hides behind the fixed footer.
- Use tabular figures; chart values never clip.
- Do not make chart color the sole way to communicate a value: the data table is the fallback.

## Data behaviour

- One record per local calendar date; an existing date asks to replace/edit.
- Dates are `YYYY-MM-DD` strings (no timestamps, no UTC shifts).
- Weight must be finite and positive; stored canonically as integer grams.
- Total change = last minus first recorded value in the selected period.
- Weekly rate = total change / elapsed calendar days * 7 (never the period preset length).
- Fewer than two measurements in the period shows `—` and a chart hint.
- Missing days are not zeros; never interpolate them.
- Periods: 7, 30, 90, 180, 365 calendar days, All, anchored at the local current date.
- CSV export uses ISO dates and canonical kilograms (plus pounds), oldest first.
- Deleting entries or an account requires confirmation.

## Accessibility

- Inputs have real labels (`TextInput` `label`); dialogs use `role="dialog"`/`aria-modal`
  (Mantine defaults) and return focus to the opener.
- The chart is paired with an `Accordion` + `Table` of the same values (full ISO dates); never
  rely on the chart alone.
- Saves, sync state and errors are announced (`role="status"`/`role="alert"`).
- Respect prefers-reduced-motion; keep text contrast at least 4.5:1.

## Scope boundary

- Shipped: local weight log, period stats and trend chart with data-table alternative, ranged CSV
  export, optional Google sign-in with D1 sync, installable PWA shell.
- Not built: reminders, shared/household accounts, sync while the app is closed, 7-day smoothing,
  BMI or health analysis, goal recommendations, data import.
- Never: analytics, trackers, external fonts, or sending measurements anywhere without an explicit
  sign-in.
