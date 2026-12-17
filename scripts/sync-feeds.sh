#!/usr/bin/env bash
# Mirror the AI & Dev Notes feed and sitemap at the site root, so search engines
# registered for https://giihan.github.io/ can read them from this host's root.
set -euo pipefail
BLOG="https://giihan.github.io/ai-dev-notes"
ROOT="https://giihan.github.io"

feed="$(curl -fsSL "$BLOG/feed.xml")"
# Point the self link at the root copy; entry links stay on the blog.
printf '%s\n' "$feed" | sed "s#<link href=\"$BLOG/feed.xml\" rel=\"self\" />#<link href=\"$ROOT/feed.xml\" rel=\"self\" />#" > feed.xml

locs="$(curl -fsSL "$BLOG/sitemap.xml" | grep -o '<loc>[^<]*</loc>' || true)"
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  for p in "/" "/Portfolio/" "/Games/" "/DOTDOT/"; do echo "  <url><loc>$ROOT$p</loc></url>"; done
  printf '%s\n' "$locs" | sed 's#^#  <url>#; s#$#</url>#'
  echo '</urlset>'
} > sitemap.xml
