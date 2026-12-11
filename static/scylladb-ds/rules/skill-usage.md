# ScyllaDB Design System — Usage Skill (for consuming projects)

Rules for building or updating UI in a project that **consumes** the ScyllaDB Design
System bundle (currently: Iliad, scylladb.com (www), ScyllaDB University; planned:
ScyllaDB Cloud and ScyllaDB Docs). Follow these rules when generating or reviewing UI
code in those projects.

> This skill is about **using** the design system. To **change** the design system itself
> (tokens, components, classes), work in the Agora repo (`ScyllaDB Design System/`) and
> follow its `skill.md`; then re-sync the bundle. **Never edit the bundle files in the
> consuming project** (`scylladb-ds/`, `agora/`) — they are overwritten on every sync.

---

## What the bundle contains

```
scylladb-ds.css     drop-in stylesheet: tokens + element styles + components + utilities + icon font
fonts/              icon font + self-hosted Roboto Flex / Roboto Mono (must stay next to the CSS)
assets/             logo/, brand-icons/, mascot/ (42 themed illustrations) and backgrounds/ SVGs
scss/               SCSS sources, if the site prefers to compile/override itself
js/                 vanilla consumer scripts (atmo.js — the Atmo WebGL backdrop)
tokens/             the source token JSON files (palettes, themes, typography, …)
rules/              this skill + look-and-feel.md (brand look & feel rules)
VERSION             version + build timestamp of what the site currently has
```

## Setup

```html
<link rel="stylesheet" href="/scylladb-ds/scylladb-ds.css">  <!-- Hugo sites -->
<link rel="stylesheet" href="/agora/scylladb-ds.css">        <!-- Iliad -->
<html data-theme="light">   <!-- light | dark | scylla -->
```

> **No local bundle? Use the MCP server.** The design system's MCP serves the same
> artifacts to AI tools without a checkout: `get-css` (the drop-in stylesheet + setup),
> `list-components` / `get-component` (a component's canonical HTML, classes & modifiers,
> and — for interactive ones like the sidebar resize / modal / dropdown / tabs — a vanilla
> **reference behavior JS** to adapt to your framework), `get-palette`
> / `get-theme-tokens` (tokens), plus the `ds://css/bundle`, `ds://scss/*`,
> `ds://tokens/*` and `ds://rules/*` resources. Start with `get-guidance` to declare your
> register (marketing / product). See `skill.md` → *MCP Server* for the endpoint & config.

Themes are switched via `data-theme` on a root element. All semantic tokens
(`--text-color`, `--bg-surface`, `--border-color`, …) remap per theme automatically.

## New-project intake (ask before you build)

Wiring a project onto the DS for the **first time**? Don't guess — ask your user these
questions, then build from the answers. (`get-guidance` returns the same list; the
living diagram is Agora's *Resources Structure* page.)

| # | Question | Answer → action |
|---|---|---|
| 1 | Product UI or marketing project? | `get-guidance { register }` — palette subset + type scale |
| 2 | Base layout template? | app shell → `.lt-app` + `.app-shell`; marketing page → `.lt-mkt` + `.scale-marketing` (`get-component layout-templates` / `layout`) |
| 3 | Theme switcher: simple or full? If full — which optional rows (Atmo background, Depth background — mutually exclusive with Atmo, Full width)? | `.theme-toggle` vs `.appearance` menu (`get-component theme-switcher`); omit unsupported rows |
| 4 | Default theme? | `light` / `dark` / `scylla` / `system` → the no-flash boot snippet |
| 5 | Global search: with the AI chat modal? | `.gs` + `.aic` vs `.gs` only (`get-component search`) |
| 6 | Brand-expressive surfaces (hero, covers, mascot)? | `get-component hero`, `list-assets` |

Extend this intake as more decisions become configurable — record new questions here,
in `get-guidance`, and on the Resources Structure diagram together.

**Brand logo is a theme token too.** Don't hardcode a logo file or switch it per
`data-theme` yourself — set the logo as a `background-image` from the per-context token so
it follows the theme: `--logo-base` (on the page background), `--logo-surface` (on a light
surface), `--logo-topnav` (the `.tn` bar), `--logo-footer` (the `.ds-footer`). The DS chrome
(`.tn-brand-mark`, `.ds-footer__logo`, `.topbar-logo-mark`, `.sidebar-logo-mark`) already
uses them; for a logo on a surface use the **`.logo-mark`** utility (or
`background: var(--logo-surface)`).

---

## Golden rules

1. **Never edit the bundle.** Missing a class/token/icon? Add it in the Agora repo and
   re-sync. Don't patch `scylladb-ds.css` or fork its classes locally.
2. **Never use raw hex/OKLCH/px values.** Always reference tokens via `var(--…)`.
3. **Prefer semantic tokens over primitives.** `var(--border-color)` over
   `var(--color-gray-100)`, `var(--text-muted)` over `var(--color-gray-600)`,
   `var(--bg-surface)` over `var(--color-white)`. Primitives are fixed values that
   ignore the active theme and surface overrides — a primitive that looks right in
   light breaks in dark/scylla. Primitives (`--color-{family}-{50…950}`) are only for
   when no semantic token expresses the role.
4. **Use the DS classes before writing custom CSS.** If it looks like a button, card,
   chip, tab, or form field — there's a class for it.
5. **Feedback colors are semantic.** success/info/warning/error tokens only for their
   meaning, never as decorative accents.
6. **Don't redefine DS variable names locally.** Especially never define your own
   `--color-gray-*` scale — it hijacks the DS palette and breaks theming.

## Surfaces (how theming works inside cards)

Some themes (scylla) have a **dark page but light surfaces**. On `.surface` / `.card` /
`.section` the semantic tokens are re-overridden to surface variants. Consequence for you:
**style content with semantic tokens** (`--text-color`, `--border-color`, `var(--shadow-1)`)
and it will read correctly both on the page and inside a card — no theme conditionals needed.

Dark chrome (topnav, sidebar) sets `--text-color: var(--nav-text)`. Any popover/menu
rendered inside it must use the DS `.dropdown` (or be teleported to `<body>`) so it
re-derives surface text colors.

---

## Available components & utilities (map)

_Auto-generated from the design system's menu by `generate-sitemap.mjs`. This is the
inventory of what the bundle ships (token editors are maintainer-only and omitted).
**Check this map before building any view** — if what you need is listed here, use the
existing DS component (via its classes, or `get-component` for the canonical markup)
instead of inventing your own. The class reference below covers the essentials._

<!-- SITEMAP:START -->
- **Brand** `brand` — Brand identity & downloadable assets.
  - **Logo** `logo` — Logo lockups + downloads (SVG / PNG / EPS).
  - **Mascot** `mascot` — Mascot illustrations + downloads.
  - **Brand Icons** `brand-icons` — Brand illustration icon set (+ preset editor).
  - **UI Icons** `ui-icons` — Functional UI icon font (feather-style glyphs).
  - **Colors** `colors` — Palette families, color spaces, WCAG contrast.
    - **Compare (Old vs New)** `compare` — Old vs new palette side-by-side.
- **Foundations** `foundations` — Design tokens & primitives: type, themes, spacing, elevation, borders, backgrounds, gradients.
  - **Typography** `typography` — Type scale, fonts, marketing scale.
  - **Themes** `themes` — Light / dark / scylla semantic token sets.
    - **Diagram Theme** `diagram-theme` — Theme tokens mapped onto Mermaid diagrams.
  - **Spacing & Layout** `spacing` — Spacer scale + stack layout helpers.
  - **Elevation & Shadows** `elevation` — Shadow elevation scale.
  - **Borders** `borders` — Radius + border-width tokens.
  - **Backgrounds** `backgrounds` — Depth background presets + the Atmo WebGL default (solid page fills live in the Theme Editor).
  - **Gradients** `gradients` — Brand gradient tokens + the token-built .cover-grad-* presets (tagged, editable).
  - **Iconography** `iconography` — Graph & topology kit: Cluster/DC/Node/database symbols + connection lines (PSC).
  - **Motion & Animation** `motion` _(todo)_ — Motion & animation tokens / guidelines.
- **Resources** `resources` — Reusable asset library: client logos, videos (presentations planned). Third-party assets, kept outside the DS brand set.
  - **Client Logos** `client-logos` — Customer / client company logos for social-proof & case-study sections (third-party trademarks, not DS brand assets); flags entries whose SVG is still missing.
  - **Videos** `videos` _(todo)_ — Reusable marketing / demo video assets.
- **Layout** `layout` — Page structure & responsive scaffolding.
  - **Breakpoints** `breakpoints` — Responsive breakpoint tokens.
  - **Layout Utilities** `layout-utilities` — The .l-* layout classes: container, full-bleed grid, column spans.
  - **Page Header** `page-header` — Universal in-content bar under the topbar: .page-header (eyebrow/title/subtitle/meta/actions slots, sticky), the .actions-bar toolbar (+ spacer), and .filter-bar. Composes existing DS blocks; consolidates Iliad dashboard-header shapes.
  - **Hero Banner** `hero` — Marketing banner block (.hero): eyebrow/title/lead/actions slots; tone scale quiet → panel (framed surface band, surface-reset aware) → brand (token reset, inverted buttons), cover image, aurora; sizes & center alignment. Composes .backdrop art.
  - **Navigation** `navigation` — Top nav, footer + sidebar nav components.
    - **Top Nav** `topnav` — Horizontal mega-menu nav.
    - **Side Nav** `sidenav` — Vertical sidebar nav: collapsing icon rail + flyout submenu, with inline subsections.
    - **Footer** `footer` — Site footer pattern.
    - **On This Page** `toc` — Right-rail table of contents with scrollspy — highlights the section you are reading.
  - **Layout Templates** `layouts` — Full-page layout templates.
- **Components** `components` — Reusable UI building blocks.
  - **Buttons** `buttons` — Button variants, sizes & states.
    - **Icon & FAB Buttons** `icon-fab-buttons` — Icon-only .btn--icon buttons + the round elevated .btn--fab.
  - **Inputs & Text Fields** `inputs` — Text inputs & form fields.
  - **Select & Dropdowns** `selects` — Selects & dropdown menus.
  - **Date Picker** `date-range-picker` — Date pickers ported from ScyllaDB Cloud usage/billing: single-date DatePicker + range DateRangePicker (presets rail + two-month range calendar + from/to inputs with Apply/Cancel). Both share the .drp popover + react-day-picker theming (--rdp-* → tokens). react-day-picker is a peer dep.
  - **Checkboxes & Radios** `checkboxes` — Checkboxes & radio groups.
  - **Toggles / Switches** `toggles` — Toggle switches.
  - **Theme Switcher** `theme-switcher` — Canonical theme switching: .theme-toggle (light↔dark icon button, CSS icon swap) + .appearance dropdown (Light/Dark/Scylla/System radios, optional Atmo / Depth (mutually exclusive backgrounds) & Full-width toggle rows). State convention: pref in localStorage scylladb-ds-theme, resolved theme on <html data-theme>.
  - **Collapsible & Accordion** `collapsible` — Disclosure panels & accordions (chevron / toggle variants).
  - **Sections** `sections` — The .section surface: default filled scaffold, .section--outline (border-only, hanging .section-legend title), forced light/dark, gradient accents.
  - **Cards** `cards` — Card surface + variants; covers (image / token-gradient presets + mascot hex badge / .cover-pin corner slot) + live explorer.
  - **Code** `code` — Inline code & code blocks.
  - **Modals & Dialogs** `modals` — Standard Modal + ConfirmDialog (portal, backdrop, Esc/scroll-lock) and the MorphModal shared-element transition.
  - **Tooltips & Popovers** `tooltips` — Hover / focus tooltips & popovers.
  - **Search & AI** `search-ai` — Global search + AI chat modal.
  - **Tabs** `tabs` — Tabbed panels.
  - **Table List** `table-list` — Compact list-as-table surface (.tl).
  - **Stats** `stats` — At-a-glance metric strip.
  - **Lists** `lists` — Styled lists (.sl): check / bullet / numbered / plain.
  - **Tables** `tables` — Responsive data tables + the sortable/filterable DataTable.
    - **Column Filter Menu** `column-filter` — DataTable with per-column filter menus (facet values, conditions, blanks) + sorting — ported from Iliad.
  - **Badges, Tags & Chips** `badges` — The label family taxonomy: .badge (non-interactive status/kind/count metadata; semantic + category tints; default look = mono/uppercase micro-label), .tag (content classification; static or plain link), .chip (interactive filter/selection/input token; selected via aria-pressed, dismissible). Live explorer + which-one-when table.
  - **Alerts & Notifications** `alerts` — Inline alerts (info / success / warning / error + primary brand callout) with a live explorer.
  - **Progress & Loaders** `progress` — Progress bars & loaders.
  - **Breadcrumbs** `breadcrumbs` — Breadcrumb trail (.breadcrumbs): nav > ol path with CSS separators.
  - **Pagination** `pagination` — Pagination controls.
  - **Avatars** `avatars` _(todo)_ — User avatars.
- **Patterns** `patterns` — Composed, multi-component patterns.
  - **Form Patterns** `forms` _(todo)_ — Form composition patterns.
  - **Data Display** `data-display` _(todo)_ — Data display patterns.
  - **Empty States** `empty-states` — The centered "nothing here" pattern (.empty-state): mascot art + one plain message + one quiet .btn--sm.btn--outlined action; revealed by JS toggling hidden.
  - **Error Handling** `error-handling` _(todo)_ — Error-handling patterns.
- **Miscellaneous** `miscellaneous` — Odds & ends.
  - **Scrollbar** `scrollbar` — Custom scrollbar styling (+ editor).
  - **Favicon** `favicon` — Favicon assets & setup.
- **Charts** `charts` — Token-themed Chart.js presets (stacked/grouped bar, stepped & smooth area, line, doughnut, scatter) with example billing data; re-theme on theme switch.
- **Roadmap** `roadmap` — Design System adoption status per product (Iliad, University, www, Cloud, Docs).
- **Experimental** `experimental` — Staging area for new, unapproved components pending review & refinement (e.g. SectionBackdrop).
- **Merge Queue** `merge-queue` — Components recreated from Iliad during its DS migration — shipped in the bundle, pending review & refinement (Toasts, Segmented control, Avatar, + tokens). Pagination and Icon/FAB buttons have graduated to Components.
<!-- SITEMAP:END -->

---

## Class reference (the essentials)

| What | Classes |
|---|---|
| Typography | `.type-h1…h6`, `.type-body`, `.type-bold`, `.type-small`, `.type-subtitle`, `.type-overline` (eyebrow/kicker above a heading — apply an accent color separately, e.g. `.text-link`), `.type-small-label` (badge/micro-label), `.type-mono` (mono family only, composable — e.g. a progress `60%` label = `.type-small.type-mono`) |
| Category accents | Themed qualitative palette for content-type / category tags (NOT status): `--category-purple`, `--category-magenta`, `--category-teal`, `--category-indigo`, each with a `-bg` tint (e.g. video badge = `color: var(--category-purple); background: var(--category-purple-bg)`) |
| Backdrop | `.backdrop` + presets `.backdrop--wave` / `--glow` / `--grid` / `--overlay` — decorative art pinned behind a section's content (content stays above). `--wave` uses the bundled `assets/backgrounds/hero-wave.svg` |
| Mascots | Themed illustrations at `assets/mascot/<name>.svg` (e.g. `university`, `driver`, `operator`, `plug`, `vector-search`, `cloud`, …) — for category covers/badges |
| Buttons | `.btn` (primary), `.btn--secondary` (indigo brand), `.btn--default` (neutral, theme-adaptive), `.btn--error` (destructive), size modifiers |
| Forms | `.form-field`, `.form-input`, `.form-select`, `.form-label`; `.input-clear` = shared round clear-field button — standard in `.gs` search (CSS auto-hides it while the input is empty; keep a placeholder) and used by the column filter |
| Selection | `.checkbox`+`.checkbox-box`, `.radio`+`.radio-dot`, `.toggle`+`.toggle-track` (input hidden inside a `<label>`); groups `.choice-group`/`--row`/`--error` |
| Alerts | `.alert` (info default) + `.alert--success/--warning/--error`, with `.alert-icon`/`.alert-body`/`.alert-title`; don't use the deprecated `.info-box` |
| Breadcrumbs | `.breadcrumbs` on a `<nav aria-label="Breadcrumb">` wrapping an `<ol>`; crumbs are links, current page = `<span aria-current="page">`; slash separator is CSS-generated (no separator markup) |
| Hero banner | `.hero` + `.hero__inner` > `__eyebrow/__title/__lead/__actions`; tones `.hero--panel` (quiet framed surface band — surface-reset aware, for cert/help/CTA strips), `.hero--brand` (dark panel, plain `.btn`/`.btn--primary` auto-invert), `.hero--cover` (`--hero-cover: url(…)` image), `.hero--aurora`; sizes `--sm/--lg`, `--center`, `--bordered`; composes `.backdrop--wave/--glow/--grid` |
| Theme switcher | `.theme-toggle` (light↔dark icon button, CSS icon swap via `html[data-theme]`) or `.appearance` + `.appearance-menu` dropdown (theme radios + optional `.appearance-row` Atmo / Depth (mutually exclusive backgrounds) / Full-width toggles); pref in `localStorage['scylladb-ds-theme']`, resolved theme on `<html data-theme>` |
| Lists & tables | `.sl` (+`-check/-bullet/-numbered`, `.done`) and `.tl` are **surfaces**. `.tl` = list-as-table: dense by default (`.tl-row` + mono `.tl-name`/`.tl-desc`/`.tl-value`, consumer sets `grid-template-columns`); content lists via density `.tl--sm/--base/--md`, `.tl--no-dividers` (hover reads as a pill), header `.tl-header` (> `-aside`/`-info` > `-title`/`-desc`), row title `.tl-title`, trailing `.tl-chev`; rows may be `<a class="tl-row">` (link colors reset). Tables are responsive via a wrapper: `.table-responsive` = bare horizontal scroll (no frame — safe inside a card/section), `.table-surface` = framed standalone surface (also scrolls). A bare `<table>` inside a card/section joins that surface. Variants `.table-striped`, `.table-hover` |
| Tooltips | `.tooltip-wrap` around the trigger + `.tooltip tooltip--top/--bottom/--left/--right` (`role="tooltip"`); CSS-only, shows on hover/focus-within; keep text short (no wrapping) |
| Cards | `.card`, `.card--xs/--sm/--lg/--flush/--hoverable/--dashed` (padding scale: x-axis one spacer step > y-axis), `.card-section`, `.card-header`, `.card-footer`, `.card-divider` |
| Layout | `.section`, `.section--outline` (border-only, no fill — canonical element `<fieldset>`, title hangs on the outline as `<legend class="section-legend">`; frame color = `--section-outline-border` + surface variant, themeable per theme), `.vstack`, `.hstack` (flex stacks, default `gap-sm`), `.justify-start/center/end/between` (flex `justify-content`) |
| Modals | `.modal-backdrop` (scrim + scroll container) > `.modal` (+`--sm/--md/--lg`) > `.modal-header`(`.modal-title` + close) / `.modal-body` / `.modal-footer`; portal to `<body>`, Esc + scroll-lock (see reference JS). Opt-in celebratory modifiers: `.modal-backdrop--blur` (frosts app behind the scrim) + `.modal--bounce` (overshoot pop entrance, `--motion-ease-bounce`; reduced-motion safe) — for completion/achievement overlays, not routine dialogs |
| Chrome | `.topnav*`, `.sidebar`/`.sb-*`, `.footer*`, `.dropdown` |
| App shell | `.app-shell` › `.app-side` (sticky nav column, `--sidebar-width`; collapses to an off-canvas drawer < 1200px) + `.app-content` › `.topbar` (sticky, `--topbar-h`) / `.main` (scrolling content). Full-page product/dashboard scaffold — see below |
| Labels | One family, three roles. `.badge` = tiny NON-interactive status/kind/count metadata: semantic `.badge--success/--info/--warning/--error` (real state only) + category `.badge--teal/--indigo/--purple/--magenta`; the default badge IS the mono/uppercase micro-label (`.badge--upper` = deprecated no-op alias). `.tag` (in `.tags`) = content classification — static `<span>` or plain `<a>`, never a control (`.tag--active`/`button.tag` removed 0.5.27). `.chip` (in `.chip-set`) = the INTERACTIVE one: filters/selections/input tokens — `.chip--clickable`, selected via `aria-pressed="true"` or `.is-active` (solid primary fill), dismiss via `.chip-close`, colors `--primary…--error`, `.chip--sm` |
| Misc | `.stats*`; covers: `.cover--mascot` (gradient + children; `.cover-hex` mascot badge) + token gradient presets `.cover-grad-{sky,iris,navy,ember,violet,crimson}` + `.cover-pin` corner badge slot |
| Icons | `.icon-<name>` (icon font); brand SVGs in `assets/brand-icons/` |
| Elevation | `.shadow-1…N` |
| Stacking | z-index tokens `--z-dropdown(1000)/--z-sticky(1020)/--z-chrome(1030)/--z-modal-backdrop(1040)/--z-modal(1050)/--z-popover(1070)/--z-tooltip(1080)/--z-toast(1090)` + `--z-raised(10)` — never literal z-index values |
| Motion | `--motion-duration-fast` (140ms — dropdowns, hovers, toggles), `--motion-duration-base` (220ms — modals, panels), `--motion-ease` (decelerate cubic-bezier), `--motion-ease-bounce` (overshoot pop — celebratory moments only, e.g. `.modal--bounce`) — use for all transitions/animations, no literal durations |
| Scrollbar | Global (no class) — WebKit + Firefox. Retheme via tokens on `:root`/any scope: `--scrollbar-size`, `--scrollbar-radius`, `--scrollbar-track`, `--scrollbar-thumb`, `--scrollbar-thumb-hover` |
| Spacing | `.m/p/gap-{0,3xs,2xs,xs,sm,base,md,lg,xl}` + axis/side variants (`.mt-sm`, `.px-base`, `.gap-x-xs`), `.mx-auto` |
| Container widths | `.l-container` + `--md`(72rem)/`--sm`(54rem)/`--xs`(48rem) — step down from the default cap |
| Responsive stacks | `.vstack.hstack-<bp>` (xs/sm/md/lg) — column on mobile, row from the breakpoint up |
| Text utils | `.text-muted`, `.text-emphasis`, semantic tone helpers (`.text-error`, …), `.m-0` |
| Status tints | `.bg-success/warning/error/info` — soft `--status-*-bg` washes; pair with the matching `.text-<status>` |
| Images | `.img-fluid` (responsive content image — scales with the container, keeps ratio; the default for prose/course images) + flavors `.img-rounded`, `.img-framed` |
| Empty state | `.empty-state` (centered column) > `.empty-state-art` (mascot SVG) + one plain `<p>` + optionally one quiet `.btn--sm.btn--outlined` action; ships `hidden`, JS reveals |

### Card composition

Anything with a border and a background **starts with `.card`** — it provides
background, border, radius and theme wiring. Add your own class **only for layout**
(grid, hover behavior, sizing); never re-declare `background`, `border`, `border-radius`
or `color` in it. Use `.card-section`/`.card-header`/`.card-footer` for internal
structure instead of custom padding wrappers. Headings inside `.card-header` get `.m-0`.
Don't nest `.card` directly inside `.section` — both draw a frame, so it stacks borders;
cards go directly on the page background.

### App shell

The full-page product scaffold (dashboards, consoles — Iliad, Cloud). Two columns with
sticky chrome; the **window** scrolls the content (`.app-side` and `.topbar` are sticky):

```html
<div class="app-shell">
  <aside class="app-side">        <!-- sticky 100vh nav column, width = --sidebar-width -->
    <!-- your logo -->
    <nav class="sidebar">…</nav>   <!-- DS .sidebar / .sb-* nav rail -->
  </aside>
  <div class="app-content">
    <header class="topbar">…</header>  <!-- sticky bar, height = --topbar-h -->
    <main class="main">…</main>        <!-- scrolling content region -->
  </div>
</div>
```

`--sidebar-width` (260px) and `--topbar-h` (64px) are tokens — override them on `:root` (or
mutate `--sidebar-width` at runtime for a collapsible rail; the column width follows).
**Drag-to-resize**: drop a `.app-side-resizer` handle inside `.app-side`; it writes
`--sidebar-width` clamped to `--sidebar-width-min` / `--sidebar-width-max` (with
`--sidebar-width-collapsed` for the icon rail) and persists it — grab the copy-paste behavior
JS from `get-component { "name": "sidebar" }`. **Static content navs** (course rails, docs
menus outside the app shell): `.sidebar.sidebar--static` — same nav-token skin without the
flex-fill/overflow behavior, with the `.app-side` chrome baked in (right-edge hairline +
frosted `--navigation-bg`; stretch it full-height in your layout); group `.sb-item` runs
with `.sb-section` headings. **Theme
switching** is its own component —
`get-component { "name": "theme-switcher" }`: `.theme-toggle` (light↔dark icon button, CSS
icon swap) or the `.appearance` dropdown (theme radios + optional Atmo / Depth (mutually exclusive) / Full-width rows).
Convention: preference in `localStorage['scylladb-ds-theme']`, resolved theme on
`<html data-theme>`, `scylladb-theme-change` window event. The legacy sidebar
`.theme-switcher` is **deprecated** (Iliad-only) — don't use it for new UI. The **account / user menu** belongs under the topbar
avatar (`.topbar-account`), not in the sidebar. Below 1200px `.app-side` becomes an off-canvas
drawer (toggle `.app-side--open`, dim with `.app-scrim`). Don't add your own `margin-left`
offset — the flex shell places the columns. `.lt-app` (min-height:100vh) + `.lt-grid12` are
template helpers for filling the content area.

### Page scaffolds (root classes)

The bundle **never styles bare `<html>`/`<body>`** — a page opts into a layout template
by putting the template's root class on `<body>` (canonical skeletons:
`get-component { "name": "layout-templates" }`):

- **`.lt-mkt`** — marketing page: `.tn` topnav → `<main>` (grows) → `.ds-footer`,
  flex-column at `min-height: 100vh` so the footer pins to the viewport bottom on
  short pages. Marketing sites add `.scale-marketing` next to it.
- **`.lt-app`** — app shell root; the `.app-shell` scaffold above fills it.
- **`.learn-shell`** — the 3-column learning/docs content grid (University unit
  pages): `.learn-rail` (course rail, 280px) / `.learn-content` (flexible) /
  `.learn-toc` (240px, hugging the content's right edge), with elastic **empty**
  gutters via grid areas (`'rail . content toc .'`; default tracks `280px auto minmax(auto, 1100px) 240px auto` — content caps at reading width, gutters collapse first). Retune tracks via
  `--learn-cols` (e.g. swap the TOC for a wide lab dock); collapses to one
  column under 1024px.

A scaffold owns the page flow **and the base type ramp** (`--type-body-*` tokens +
`--text-color`), so inherited text matches `.type-*`-classed chrome — don't re-declare
font sizes on `body`. The **page background stays the site's job**: set
`background: var(--bg-surface)` (or `--bg-page` / a `--page-bg` preset) on the root
in your site CSS.

### Spacing

Prefer `gap-*` (on flex/grid) over margins between siblings. `base` (32px) is the
standard step for card layouts and section spacing. For repeating spacing patterns,
put the value in component SCSS; utilities are for one-offs.

## Two flavors: Marketing vs Product UI

One shared base, two dialects — know which one your project speaks:

- **Marketing** (scylladb.com, University): a **limited, brand-first palette** — the brand
  set (primary teal, secondary indigo, accent) plus neutrals. Don't pull the status colors
  (success/info/warning/error) into marketing layouts as decoration. Uses the marketing
  type scale and the expressive elements (covers, gradients, brand icons, mascot).
- **Product UI** (Iliad, Cloud): the full semantic palette including status colors, and
  the default denser product type scale.

## Type scales

The default type scale is the **Product** scale. Marketing pages use the
**`.scale-marketing`** scope class (remaps `--type-*` to the marketing scale) —
ScyllaDB University sets it on `<html>`. Product UIs (Iliad, Cloud) must **not** add it.

## Accessibility (contrast quick check)

On a white background: steps 50–300 of any color family **fail** as text (decorative/bg
only); 400 ≈ AA for large text; 500 ≈ AA body text; 600+ ≈ AAA. On dark backgrounds,
invert (use 50–300 for text). Never pair two 300–500 step colors as text/background.

---

## Per-project notes

| Project | Bundle location | Notes |
|---|---|---|
| scylladb.com (www) | `static/scylladb-ds/` (Hugo) | marketing site |
| University | `static/scylladb-ds/` (Hugo) | sets `.scale-marketing` on `<html>` |
| Iliad | `frontend/public/agora/` (Vue + Vite) | product scale; legacy `variables.css` aliases old `--color-*` names to DS tokens — extend the alias layer, don't reintroduce raw values; never define `--color-gray-*` |
| ScyllaDB Cloud (siren-frontend) | _planned_ | nav IA drafted in Agora's `cloud.txt` |
| ScyllaDB Docs (sphinx-scylladb-theme) | _planned_ | Sphinx documentation theme; docs are content-heavy — product type scale, `.section`/`.info-box`/code styles will matter most |

## Look & feel

Brand look & feel rules (imagery, illustration, motion, voice) live in
**`rules/look-and-feel.md`** in this bundle. Check it before designing new visuals;
if it's still a placeholder, raw token/class rules above are the only constraints.

## Updating the bundle

Re-sync from the Agora repo (`npm run sync:ds` there — coordinate with the DS owner).
Additive changes are safe; breaking changes are listed in Agora's `CHANGELOG.md`.
`VERSION` tells you what the site currently has.
