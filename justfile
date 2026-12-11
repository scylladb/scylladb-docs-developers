# Recipes for developers.scylladb.com. Build/deploy plumbing lives in
# .github/workflows; these are for working locally.

hugo := env_var_or_default("HUGO", "hugo")
port := "1313"
bind := "127.0.0.1"

# ScyllaDB Design System bundle source (sibling repo's build output).
ds_src := env_var_or_default("DS_SRC", "../scylladb-design-system/dist-ds")

default:
    @just --list

# Preview the site at http://localhost:1313 with live reload
serve:
    {{ hugo }} server --bind {{ bind }} --port {{ port }} --disableFastRender

# Build to ./public the way CI does (fails on broken internal links)
build:
    {{ hugo }} --gc --minify --panicOnWarning --baseURL /
    ./scripts/check-redirects.sh public

# Build, then serve ./public through Cloudflare's Pages router (_redirects, _headers) on :8788
pages: build
    npm ci --silent
    ./node_modules/.bin/wrangler pages dev public --port 8788

# Re-sync the Design System bundle into static/scylladb-ds (never hand-edit it)
sync-ds:
    #!/usr/bin/env bash
    set -euo pipefail
    test -f "{{ ds_src }}/scylladb-ds.css" || { echo "DS bundle not found at {{ ds_src }}: run 'npm run build:ds' in scylladb-design-system"; exit 1; }
    rm -rf static/scylladb-ds
    cp -R "{{ ds_src }}" static/scylladb-ds
    echo "synced DS bundle → static/scylladb-ds (version $(tail -1 static/scylladb-ds/VERSION))"

# Replace a simulation with the latest from its repo (see README → Simulations)
sim-update dir repo branch="main":
    #!/usr/bin/env bash
    # Remove + re-add rather than `git subtree pull`: the demos moved from
    # docs/source/_extra/demos/ in the Hugo migration, and subtree's squash
    # metadata still names the old prefix, so a pull can't find its base.
    set -euo pipefail
    test -z "$(git status --porcelain)" || { echo "commit or stash your changes first"; exit 1; }
    git rm -rq "static/demos/{{ dir }}"
    git commit -qm "Simulations: remove {{ dir }} before update"
    git subtree add --prefix="static/demos/{{ dir }}" "https://github.com/{{ repo }}" "{{ branch }}" --squash
