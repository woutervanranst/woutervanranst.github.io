import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const pages = ['/about/', '/posts/', '/'].map((path) => `<url><loc>${new URL(path, site)}</loc></url>`);
  const posts = (await getPosts()).map(({ data }) => `<url><loc>${new URL(data.permalink, site)}</loc><lastmod>${data.date.toISOString()}</lastmod></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...posts].join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
