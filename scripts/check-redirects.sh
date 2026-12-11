#!/usr/bin/env bash
# Every non-splat destination in static/_redirects must be a page in the
# build, so an old Sphinx URL never 301s into a 404.
# Usage: scripts/check-redirects.sh <built-site-dir>
set -euo pipefail
site="${1:-public}"
fail=0
while read -r from to code; do
  case "$from" in ''|\#*) continue ;; esac
  case "$to" in *:*) continue ;; esac  # splats, placeholders, external
  path="$site${to%/}"
  if [ -f "$path/index.html" ] || [ -f "$path" ] || { [ "$to" = "/" ] && [ -f "$site/index.html" ]; }; then
    continue
  fi
  echo "::error::_redirects: $from → $to, but the build has no $to"
  fail=1
done < static/_redirects
[ "$fail" = 0 ] && echo "All redirect targets exist."
exit "$fail"
