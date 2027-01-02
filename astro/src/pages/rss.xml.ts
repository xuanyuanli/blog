import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { profile } from '@/content/site';
import { getArchiveData } from '@/lib/archive';
import { escapeXml, toAbsoluteUrl, toCanonicalUrl, toRfc822Date } from '@/lib/seo';

interface FeedItem {
  title: string;
  link: string;
  date: string;
  description: string;
  category: string;
}

export const GET: APIRoute = async () => {
  const thoughtEntries = await getCollection('thoughts');
  const thoughtItems: FeedItem[] = thoughtEntries.map((entry) => {
    const slug = entry.data.path || entry.slug;
    return {
      title: entry.data.title,
      link: toCanonicalUrl(`/thoughts/${slug}/`),
      date: entry.data.date.toISOString().slice(0, 10),
      description: entry.data.excerpt,
      category: '思考碎片',
    };
  });

  const archiveData = getArchiveData();
  const archiveItems: FeedItem[] = archiveData.recentArchivePosts
    .filter((post) => Boolean(post.date && post.url))
    .slice(0, 30)
    .map((post) => ({
      title: post.title,
      link: toCanonicalUrl(post.url),
      date: post.date,
      description: `收录于轩辕李技术知识库「${post.topCategory}」分类。`,
      category: post.topCategory || '技术沉淀',
    }));

  const mergedItems = [...thoughtItems, ...archiveItems]
    .filter((item) => Boolean(item.date))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30);

  const lastBuildDate = mergedItems[0]?.date
    ? toRfc822Date(mergedItems[0].date)
    : new Date().toUTCString();

  const itemsXml = mergedItems
    .map((item) =>
      [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(item.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
        `      <pubDate>${escapeXml(toRfc822Date(item.date))}</pubDate>`,
        `      <description>${escapeXml(item.description)}</description>`,
        `      <category>${escapeXml(item.category)}</category>`,
        '    </item>',
      ].join('\n')
    )
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml('轩辕李 · 技术与思考')}</title>`,
    `    <link>${escapeXml(toCanonicalUrl('/'))}</link>`,
    `    <description>${escapeXml(`${profile.tagline}：${profile.heroSubtitle}。聚合主站思考碎片与技术知识库最新文章。`)}</description>`,
    '    <language>zh-CN</language>',
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(toAbsoluteUrl('/rss.xml'))}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
