# weight-tracker

Project-specific instructions for coding agents. The global OpenCode instructions still apply.

## UI: Mantine only

- Read `design/COMPONENTS.md` before adding or changing any UI.
- Use `@mantine/core` and `@mantine/charts` components. Do not write raw HTML controls
  (`<button>`, `<input>`, `<select>`, `<textarea>`, `<table>`, `<a>`, `<dialog>`) in
  `src/**/*.tsx`; `src/styles/designSystem.test.ts` fails the suite if you do.
- Colors, fonts and radius come from `src/theme.ts` and `design/tokens.css`. Do not hard-code
  hex colors in components and do not add component CSS files; use theme values and style props.
- Keep the access rules in `design/COMPONENTS.md`: 44 px targets, labels on inputs, `dialog`
  semantics for the entry sheet, and a data-table alternative to the chart.

## Verification before saying it works

```
pnpm test
pnpm build
pnpm exec playwright test
```

`pnpm build` runs `tsc --noEmit`; Playwright serves the built app through `pnpm preview`.

## Assets: regenerate, never leave stale

- After any UI change, run `pnpm exec playwright test` (writes `e2e/screenshots/*.png`) and then
  `python design/render_screens.py` (writes `design/previews/*.png` and
  `design/contact-sheet.png`). Commit those images with the UI change. Do not hand-draw previews.
- When shipping, bump `CACHE` in `public/sw.js` (`mass-weight-tracker-vN`) so clients purge the
  previous app-shell cache. Navigations are network-first, so a deploy is picked up immediately;
  the cache is the offline fallback.
- After `pnpm deploy`, check the deployed URL serves the new hashed bundle before calling it
  shipped.
