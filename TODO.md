# TODO — Convert portfolio to full Tailwind

- [x] Replace custom layout classes in `index.html` (e.g. topbar/hero/grid/card/btn/etc.) with Tailwind utility classes.

- [ ] Recreate the CSS-driven look (background gradients, panels, borders, typography sizes, spacing, responsive breakpoints, toast transitions, mobile nav dropdown styling) purely in Tailwind.
- [ ] Update `src/input.css` (if needed) to add any small base rules Tailwind can’t express with utilities.
- [ ] Remove dependency on `styles.css` by deleting its `<link>` from `index.html`.

- [ ] Ensure Tailwind `content` includes `index.html` (already present) and update if new files are introduced.
- [ ] Run `npm run build` to regenerate `dist/styles.css`.
- [ ] Quick visual check by opening `index.html` and validating responsiveness (980px and 720px breakpoints) and nav/toast behavior.
