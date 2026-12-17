#!/usr/bin/env bash
# Mirror the AI & Dev Notes feed and sitemap at the site root, so search engines
# registered for https://giihan.github.io/ can read them from this host's root.
set -euo pipefail
BLOG="https://giihan.github.io/ai-dev-notes"
ROOT="https://giihan.github.io"

# Naver Search Advisor wants RSS 2.0, so convert the blog's Atom feed.
curl -fsSL "$BLOG/feed.xml" | python3 "$(dirname "$0")/atom-to-rss.py" > feed.xml

locs="$(curl -fsSL "$BLOG/sitemap.xml" | grep -o '<loc>[^<]*</loc>' || true)"
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  for p in "/" "/Portfolio/" "/Games/" "/DOTDOT/"; do echo "  <url><loc>$ROOT$p</loc></url>"; done
  printf '%s\n' "$locs" | sed 's#^#  <url>#; s#$#</url>#'
  echo '</urlset>'
} > sitemap.xml
