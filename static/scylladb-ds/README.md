# ScyllaDB Design System bundle (v0.5.82)

Built from the ScyllaDB Design System app. Drop-in for other projects.

## Quick use (any site, incl. Hugo)
1. Copy this folder into the site (e.g. `static/scylladb-ds/`).
2. Link the CSS and set a theme on a root element:
   ```html
   <link rel="stylesheet" href="/scylladb-ds/scylladb-ds.css">
   <html data-theme="light"> <!-- or "dark" / "scylla" -->
   ```
   Fonts load from `./fonts/` relative to the CSS — keep them next to it.
3. Use the classes directly: `.btn`, `.btn--error`, `.card`, `.section`,
   `.form-field/.form-input`, `.type-h1…`, `.icon-<name>`, `.shadow-1…`,
   text utilities (`.text-muted`), spacing utilities (`.p-sm`, `.gap-base`).

## SCSS / overriding
`scss/ds.scss` + partials are included if you'd rather compile yourself
(e.g. Hugo Pipes) and override tokens. `tokens/*.json` are the source values.

## Rules (for developers & AI agents)
`rules/skill-usage.md` — how to build UI with this design system (classes, tokens,
composition rules). `rules/look-and-feel.md` — brand look & feel rules. Point your
agent/editor at these when working in this project. Don't edit them here — they're
maintained in the design system repo and overwritten on every sync.

## Updating
Re-run `npm run build:ds` in the design system, then copy this folder again
(or `npm run sync:ds`). Changes are additive by default; breaking changes are
noted in the design system's CHANGELOG. Check `VERSION`.
