import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  caseStudies,
  collaborationPrinciples,
  collaborations,
  contactTemplatePrompts,
  featuredArchivePermalinks,
  principles,
  profile,
} from '@/content/site';
import {
  caseStudiesEn,
  collaborationPrinciplesEn,
  collaborationsEn,
  contactTemplatePromptsEn,
  domainLabelsEn,
  principlesEn,
  profileEn,
} from '@/content/site.en';
import { getArchiveData, getFeaturedArchivePosts } from '@/lib/archive';
import { toAbsoluteUrl, toCanonicalUrl } from '@/lib/seo';

function formatLink(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('/#') || url.startsWith('#')) return toAbsoluteUrl(url);
  return toCanonicalUrl(url);
}

export const GET: APIRoute = async () => {
  const thoughtEntries = await getCollection('thoughts');
  const thoughts = [...thoughtEntries]
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => ({
      slug: entry.data.path || entry.slug,
      title: entry.data.title,
      date: entry.data.date.toISOString().slice(0, 10),
      excerpt: entry.data.excerpt,
      url: toCanonicalUrl(`/thoughts/${entry.data.path || entry.slug}/`),
    }));

  const archiveData = getArchiveData();
  const featuredArchive = getFeaturedArchivePosts(featuredArchivePermalinks);
  const recentArchive = archiveData.recentArchivePosts.slice(0, 10);

  const lines: string[] = [
    '# Xuanyuan Li (轩辕李) — AI Product Architect',
    '',
    `> ${profileEn.bio}`,
    `>`,
    `> 中文定位：${profile.tagline}（${profile.heroSubtitle}）。${profile.bio}`,
    '',
    '## Identity & Canonical Links',
    '',
    `- Main Site (zh-CN): ${toCanonicalUrl('/')}`,
    `- English Collaboration Interface (en): ${toCanonicalUrl('/en/')}`,
    `- Thoughts Index (zh-CN): ${toCanonicalUrl('/thoughts/')}`,
    `- Technical Knowledge Base (zh-CN Archive): ${toCanonicalUrl('/archive/')}`,
    `- RSS Feed: ${toAbsoluteUrl('/rss.xml')}`,
    `- Sitemap: ${toAbsoluteUrl('/sitemap.xml')}`,
    `- GitHub: ${profile.github}`,
    `- Apify Store: ${profile.apify}`,
    `- Dev.to: ${profile.devto}`,
    `- Email: ${profile.email}`,
    `- Availability: ${profileEn.statusBadge} / ${profile.statusBadge}`,
    '',
    '## Collaboration Interface (How to Work With Me)',
    '',
    '### English Services',
    '',
    ...collaborationsEn.flatMap((item) => [
      `#### ${item.index}. ${item.title}`,
      `- Problem: ${item.painPoint}`,
      `- Format: ${item.engagement}`,
      `- Deliverables: ${item.deliverables}`,
      `- Best for: ${item.audience}`,
      '',
    ]),
    '### 中文合作方式',
    '',
    ...collaborations.flatMap((item) => [
      `#### ${item.index}. ${item.title}`,
      `- 痛点：${item.painPoint}`,
      `- 方式：${item.engagement}`,
      `- 交付物：${item.deliverables}`,
      `- 适合对象：${item.audience}`,
      '',
    ]),
    '### Working Principles & Boundaries / 协作原则与边界',
    '',
    ...collaborationPrinciplesEn.map(
      (item, idx) =>
        `- **${item.title}** (${collaborationPrinciples[idx]?.title ?? ''}): ${item.description}`
    ),
    '',
    '### First Message Template / 来信参考模板',
    '',
    ...contactTemplatePromptsEn.map(
      (item, idx) =>
        `${item.step}. **${item.title}** (${contactTemplatePrompts[idx]?.title ?? ''}): ${item.hint}`
    ),
    '',
    '## Selected Production Work',
    '',
    ...caseStudiesEn.flatMap((study, idx) => {
      const zhStudy = caseStudies[idx];
      const links = (study.links ?? [])
        .map((link) => `[${link.label}](${formatLink(link.url)})`)
        .join(' · ');
      return [
        `### ${study.index}. ${study.title}${zhStudy ? ` / ${zhStudy.title}` : ''}`,
        `- Role: ${study.role}`,
        `- Summary: ${study.description}`,
        `- Tags: ${study.tags.join(', ')}`,
        ...study.highlights.map((h) => `  - ${h}`),
        ...(links ? [`- Links: ${links}`] : []),
        '',
      ];
    }),
    '## Core Engineering Principles',
    '',
    ...principlesEn.map(
      (item, idx) =>
        `${item.index}. **${item.title}**（${principles[idx]?.title ?? ''}）— ${item.description}`
    ),
    '',
    `## Main Site Thoughts (${thoughts.length})`,
    '',
    ...thoughts.map(
      (thought) => `- [${thought.title}](${thought.url}) (${thought.date}): ${thought.excerpt}`
    ),
    '',
    `## Curated Cornerstone Technical Essays (${featuredArchive.length})`,
    '',
    ...featuredArchive.map(
      (post) =>
        `- [${post.title}](${toCanonicalUrl(post.url)}) (${post.date || 'essay'} · ${post.label}): ${post.note}`
    ),
    '',
    '## Technical Knowledge Base Index',
    '',
    `- Since: ${archiveData.sinceYear}`,
    `- Total Essays: ${archiveData.totalCount}`,
    `- Archive Home: ${toCanonicalUrl('/archive/')}`,
    '',
    '### Domains',
    '',
    ...archiveData.domainStats.map((domain) => {
      const enMeta = domainLabelsEn[domain.id];
      const titleLabel = enMeta ? `${domain.title} / ${enMeta.title}` : domain.title;
      return `- [${titleLabel}](${toCanonicalUrl(domain.url)}) — ${domain.count} essays (${domain.keywords})`;
    }),
    '',
    '### Latest 10 Technical Essays',
    '',
    ...recentArchive.map(
      (post) =>
        `- [${post.title}](${toCanonicalUrl(post.url)}) (${post.date || 'n/a'} · ${post.topCategory})`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
