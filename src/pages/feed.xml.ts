import type { APIRoute } from 'astro';
import { site } from '../lib/site';
import { getPosts, titleText } from '../lib/posts';

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Feed readers do not have our stylesheet or our address: drop the code colours and make links absolute. */
const forReaders = (html: string, base: string) =>
  html
    .replace(/<pre class="astro-code[^>]*>[\s\S]*?<\/pre>/g, (pre) => pre.replace(/<\/?span[^>]*>/g, '').replace(/<pre[^>]*>/, '<pre>'))
    .replace(/ (src|href)="\/(?!\/)/g, ` $1="${base}`);

export const GET: APIRoute = async ({ site: base }) => {
  const root = base!.href;
  const now = new Date().toUTCString();
  const items = (await getPosts()).slice(0, 10).map((post) => {
    const link = root + post.data.permalink.slice(1);
    return `<item>
<title>${xml(titleText(post.data.title))}</title>
<description>${xml(forReaders(post.rendered!.html, root))}</description>
<pubDate>${post.data.date.toUTCString()}</pubDate>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
</item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${xml(site.title)}</title>
<description>${xml(site.description)}</description>
<link>${root}</link>
<atom:link href="${root}feed.xml" rel="self" type="application/rss+xml" />
<pubDate>${now}</pubDate>
<lastBuildDate>${now}</lastBuildDate>
${items.join('\n')}
</channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
