# developers.scylladb.com

Guides, hands-on labs and interactive simulations for developers building on
ScyllaDB. A [Hugo](https://gohugo.io) site on the ScyllaDB Design System,
hosted on Cloudflare Pages. It shares its look (top nav, footer, three-column
docs shell, brand tokens) with
[ScyllaDB University](https://github.com/scylladb/scylladb-site-university).

| Environment | URL | Pages project |
|---|---|---|
| Production | https://developers.scylladb.com | `scylladb-developers-prod` |
| Staging | https://developers.scylladb.dev | `scylladb-developers-staging` |
| PR previews | posted on each pull request | `scylladb-developers-staging` |

## Run it locally

```bash
brew install hugo just
just serve          # http://localhost:1313, live reload
```

`just build` builds the way CI does: it fails on a broken internal link and
checks that every redirect lands on a real page. `just pages` serves that
build through Cloudflare's Pages router, so `_redirects` and `_headers`
behave as they will in production (needs Node).

## Write and edit pages

Pages are Markdown in `content/`. The path is the URL:

| File | URL |
|---|---|
| `content/getting-started/what.md` | `/getting-started/what/` |
| `content/getting-started/dynamodb/_index.md` | `/getting-started/dynamodb/` |

Front matter:

```yaml
---
title: "Cost Units"            # page title and nav label
linkTitle: "Units"             # optional shorter nav / breadcrumb label
description: "…"               # meta description and search snippet
keywords: ["DynamoDB", "RCU"]
toc: false                     # hide "On this page" and give embeds the full width
---
```

**Left nav.** `data/nav.yaml` is the tree in the left rail, in order. A new
page does not show in the nav until you add it there. The build fails if an
entry points at a page that doesn't exist. Previous/next links follow the
same order.

**Callouts** use GitHub's alert syntax:

```markdown
> [!NOTE]
> DynamoDB rounds item sizes up to the next 4 KB.
```

`[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and `[!CAUTION]` work too.

**Footnotes:** `text[^r1]` and, at the end, `[^r1]: [Source](https://…)`.

**Shortcodes** (in `layouts/_shortcodes/`):

| Shortcode | Use |
|---|---|
| `{{< tabs >}}{{< tab title="Python" >}}…{{< /tab >}}{{< /tabs >}}` | Tabbed content. Tabs with the same title stay in step across the page, and the choice is remembered. |
| `{{< cards >}}{{< card title="…" link="/…/" description="…" icon="/icons/x.svg" cta="Learn more" >}}{{< /cards >}}` | Grid of link cards |
| `{{< figure src="/…/x.png" alt="…" width="300px" caption="…" >}}` | Image. A `px` width floats it beside the text. Add `theme="light"` or `theme="dark"` to show it in one theme only, for light/dark diagram pairs. |
| `{{< youtube id="…" >}}` | YouTube video |
| `{{< lab src="https://play.instruqt.com/embed/…" >}}` | Instruqt lab |
| `{{< embed src="…" title="…" ratio="16x9" >}}` | Any other iframe |
| `{{< simulation name="repair-viz" >}}` | A simulation from `static/demos/` |
| `{{< html >}}…{{< /html >}}` | Raw HTML, for widgets Markdown can't express. Keep it rare. |

Images go in `static/` and are referenced from the site root
(`/getting-started/dynamodb/images/x.png`).

## Publish a change

1. Open a pull request against `main`. CI builds it and posts a preview URL.
2. Merge. The change deploys to staging (developers.scylladb.dev).
3. Approve the production deploy on the workflow run page. The change goes to
   developers.scylladb.com.

To roll back, run **Build + deploy** by hand (Actions → Run workflow) with the
environment and an older commit from `main`.

## Simulations

The simulations pages embed standalone pages from their own repositories.
Each one is copied into `static/demos/<dir>/` as a squashed git subtree, and
the `simulation` shortcode shows it in a same-origin iframe that follows the
site's light/dark theme.

| Simulation | Directory in `static/demos/` | Repository | Branch |
|---|---|---|---|
| High Availability | `scylladb-ha-demo` | [tzach/scylladb-ha-demo](https://github.com/tzach/scylladb-ha-demo) | `master` |
| Tablets | `scylladb-tablets-demo` | [tzach/scylladb-tablets-demo](https://github.com/tzach/scylladb-tablets-demo) | `main` |
| Compaction Strategies | `compaction-viz` | [tzach/compaction-viz](https://github.com/tzach/compaction-viz) | `main` |
| Incremental Repair | `repair-viz` | [tzach/repair-viz](https://github.com/tzach/repair-viz) | `main` |
| Materialized Views and Secondary Indexes | `scylladb-mv-viz` | [tzach/scylladb-mv-viz](https://github.com/tzach/scylladb-mv-viz) | `main` |

Don't edit the files in `static/demos/`. Make the change in the simulation's
repository, then update the copy here:

```bash
just sim-update repair-viz tzach/repair-viz main
```

If the simulation looks different afterwards, retake its card screenshot
(`static/img/simulations/<dir>.png`, 1440×900) and update the description in
`content/simulations/<name>.md` if its features changed.

To add a simulation: `git subtree add --prefix=static/demos/<dir>
https://github.com/<owner>/<repo> <branch> --squash`, add
`content/simulations/<name>.md` with `{{< simulation name="<dir>" >}}`, add
a `simulation-card` to `content/simulations/_index.md` and an entry to
`data/nav.yaml`.

A simulation must be one static `index.html` with no build step, and must
read its theme from `data-theme` on `<html>` (key `scylladb-ds-theme` in
`localStorage`) rather than forcing one.

## Layout of the repo

```
content/            pages (Markdown)
data/nav.yaml       left-rail tree
data/topnav.yaml    top nav; data/footer.yaml: footer links
layouts/            Hugo templates, shortcodes, render hooks
assets/css/         override.css + brand.css + chroma.css: shared with university
                    docs.css: developers-only components
assets/js/docs.js   nav, tabs, TOC, simulation theme sync
static/scylladb-ds/ Design System bundle (`just sync-ds`; never hand-edit)
static/demos/       simulations (git subtrees; never hand-edit)
static/_redirects   old Sphinx URLs (/stable/….html) → new URLs
```

## Cloudflare and GitHub setup (one time)

The workflows expect:

- Cloudflare Pages projects `scylladb-developers-staging` and
  `scylladb-developers-prod` (Direct Upload), with custom domains
  `developers.scylladb.dev` and `developers.scylladb.com`.
- GitHub environments `staging` and `production`, both restricted to `main`,
  with a required reviewer on `production`. Each holds the secrets
  `CLOUDFLARE_API_TOKEN` (Account → Cloudflare Pages: Edit) and
  `CLOUDFLARE_ACCOUNT_ID`.
- Optionally, Cloudflare Access in front of `developers.scylladb.dev`, as
  university does for its staging host.

Until DNS for developers.scylladb.com moves to the Pages project, the old
Sphinx build on GitHub Pages keeps serving it, frozen at its last deploy.
