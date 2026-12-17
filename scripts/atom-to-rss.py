"""Convert the blog's Atom feed (stdin) to RSS 2.0 (stdout); Naver Search Advisor accepts RSS 2.0."""
import sys
import xml.etree.ElementTree as ET
from datetime import datetime
from email.utils import format_datetime
from xml.sax.saxutils import escape

A = '{http://www.w3.org/2005/Atom}'
root = ET.fromstring(sys.stdin.buffer.read())

def text(el, tag):
    found = el.find(A + tag)
    return (found.text or '').strip() if found is not None else ''

def rfc822(value):
    try:
        return format_datetime(datetime.fromisoformat(value))
    except ValueError:
        return ''

def link(el):
    for l in el.findall(A + 'link'):
        if l.get('rel') in (None, 'alternate'):
            return l.get('href', '')
    return ''

out = ['<?xml version="1.0" encoding="UTF-8"?>',
       '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">', '<channel>',
       f'  <title>{escape(text(root, "title"))}</title>',
       '  <link>https://giihan.github.io/</link>',  # must match the site registered in Search Advisor
       f'  <description>{escape(text(root, "subtitle") or text(root, "title"))}</description>',
       '  <language>ko</language>',
       '  <atom:link href="https://giihan.github.io/feed.xml" rel="self" type="application/rss+xml" />']
if text(root, 'updated'):
    out.append(f'  <lastBuildDate>{rfc822(text(root, "updated"))}</lastBuildDate>')
for e in root.findall(A + 'entry'):
    url = link(e)
    out += ['  <item>',
            f'    <title>{escape(text(e, "title"))}</title>',
            f'    <link>{escape(url)}</link>',
            f'    <guid isPermaLink="true">{escape(text(e, "id") or url)}</guid>',
            f'    <description>{escape(text(e, "summary") or text(e, "content"))}</description>']
    when = rfc822(text(e, 'published') or text(e, 'updated'))
    if when:
        out.append(f'    <pubDate>{when}</pubDate>')
    out.append('  </item>')
out += ['</channel>', '</rss>']
sys.stdout.write('\n'.join(out) + '\n')
