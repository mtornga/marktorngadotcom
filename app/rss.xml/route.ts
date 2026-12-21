import { NextRequest } from 'next/server';
import { getUnifiedFeed } from '@/lib/content';
import { SITE_URL, siteIdentity } from '@/lib/site-data';

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  // 'mawkin' is the public name of the 'deer-ai' workstream key; 'roving-ward' was its short-lived predecessor.
  const requestedStream = searchParams.get('stream');
  const streamFilter =
    requestedStream === 'mawkin' || requestedStream === 'roving-ward' ? 'deer-ai' : requestedStream;
  const publicStream = streamFilter === 'deer-ai' ? 'mawkin' : streamFilter;

  const allItems = getUnifiedFeed();
  const items = streamFilter
    ? allItems.filter((item) => {
        if (streamFilter === 'ai') {
          return item.stream === 'ai' || item.stream === 'stl';
        }
        if (streamFilter === 'county' || streamFilter === 'civic') {
          return item.stream === 'county' || item.stream === 'civic';
        }
        return item.stream === streamFilter;
      })
    : allItems;

  const feedTitle = streamFilter
    ? `Mark Tornga — ${(publicStream ?? '').replace('-', ' ').toUpperCase()} Stream`
    : 'Mark Tornga — Dispatches & Writing';
  const selfHref = streamFilter
    ? `${SITE_URL}/rss.xml?stream=${encodeURIComponent(publicStream ?? '')}`
    : `${SITE_URL}/rss.xml`;

  const rssItems = items
    .map((item) => {
      const pubDate = new Date(item.date || Date.now()).toUTCString();
      const link = `${SITE_URL}${item.href}`;
      const categories = [item.stream === 'deer-ai' ? 'mawkin' : item.stream, ...item.tags]
        .map((c) => `<category>${escapeXml(c)}</category>`)
        .join('');
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(item.summary)}</description>
      ${categories}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(siteIdentity.declarativeStatement)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(selfHref)}" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800, s-maxage=1800',
    },
  });
}
