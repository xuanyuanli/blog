import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getArchiveData } from '@/lib/archive';
import { escapeXml, toCanonicalUrl } from '@/lib/seo';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  priority: string;
  alternates?: Array<{ hreflang: string; href: string }>;
}

const BILINGUAL_ALTERNATES = [
  { hreflang: 'zh-CN', href: toCanonicalUrl('/') },
  { hreflang: 'en', href: toCanonicalUrl('/en/') },
  { hreflang: 'x-default', href: toCanonicalUrl('/') },
];

export const GET: APIRoute = async () => {
  const entryMap = new Map<string, SitemapEntry>();

  const addEntry = (entry: SitemapEntry) => {
    const loc = toCanonicalUrl(entry.loc);
    if (!entryMap.has(loc)) {
      entryMap.set(loc, { ...entry, loc });
    }
  };

  // 1 & 2. 双语首页
  addEntry({
    loc: '/',
    priority: '1.0',
    alternates: BILINGUAL_ALTERNATES,
  });
  addEntry({
    loc: '/en/',
    priority: '0.9',
    alternates: BILINGUAL_ALTERNATES,
  });

  // 3. 思考列表页
  addEntry({
    loc: '/thoughts/',
    priority: '0.8',
  });

  // 4. 主站思考文章
  const thoughtEntries = await getCollection('thoughts');
  const sortedThoughts = [...thoughtEntries].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  for (const entry of sortedThoughts) {
    const slug = entry.data.path || entry.slug;
    const date = entry.data.date.toISOString().slice(0, 10);
    addEntry({
      loc: `/thoughts/${slug}/`,
      lastmod: date,
      priority: '0.7',
    });
  }

  // 5. 技术知识库入口与四大知识域
  const archiveData = getArchiveData();
  addEntry({
    loc: '/archive/',
    priority: '0.8',
  });
  for (const domain of archiveData.domainStats) {
    addEntry({
      loc: domain.url,
      priority: '0.7',
    });
  }

  // 6. 知识库全量文章
  for (const post of archiveData.allPosts) {
    if (!post.url) continue;
    addEntry({
      loc: post.url,
      lastmod: post.date || undefined,
      priority: '0.6',
    });
  }

  const urlsXml = Array.from(entryMap.values())
    .map((item) => {
      const lines = ['  <url>', `    <loc>${escapeXml(item.loc)}</loc>`];
      if (item.lastmod) {
        lines.push(`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`);
      }
      if (item.alternates) {
        for (const alt of item.alternates) {
          lines.push(
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
          );
        }
      }
      lines.push(`    <priority>${escapeXml(item.priority)}</priority>`);
      lines.push('  </url>');
      return lines.join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlsXml,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
