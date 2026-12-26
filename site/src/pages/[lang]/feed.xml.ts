import type { APIRoute } from 'astro';
import { articlePath, href, langs, type Lang } from '../../i18n';
import { knowledge } from '../../i18n/knowledge';
import { topics } from '../../i18n/topics';

export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const url = (path: string) => new URL(href(path), site).href;
  const items = (await topics(lang)).slice(0, 30).map((a) => `  <item>
    <title>${esc(a.data.title)}</title>
    <link>${url(articlePath(a.id))}</link>
    <guid>${url(articlePath(a.id))}</guid>
    <description>${esc(a.data.description)}</description>
    <pubDate>${new Date(`${a.data.published}Z`).toUTCString()}</pubDate>
  </item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
  <title>${knowledge[lang].feedTitle}</title>
  <link>${url(`${lang}/`)}</link>
  <description>${esc(knowledge[lang].feed)}</description>
  <language>${lang}</language>
  <atom:link href="${url(`${lang}/feed.xml`)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
</channel></rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
