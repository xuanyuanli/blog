import type { CaseStudy, Collaboration, Principle } from '@/lib/types';

export const SITE_URL = 'https://xuanyuanli.cn';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/avatar.png`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ZH_ID = `${SITE_URL}/#service-zh`;
export const SERVICE_EN_ID = `${SITE_URL}/#service-en`;

/** 将站内路径规范化为无双斜杠的绝对 URL */
export function toAbsoluteUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return `${SITE_URL}/`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const cleaned = `/${trimmed}`.replace(/\/{2,}/g, '/');
  return `${SITE_URL}${cleaned}`;
}

/** 构造规范 canonical URL（根路径保留末尾 /，无扩展名路径统一补齐末尾 /） */
export function toCanonicalUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed || trimmed === '/') return `${SITE_URL}/`;
  if (/^https?:\/\//i.test(trimmed)) {
    const parsed = new URL(trimmed);
    return toCanonicalUrl(parsed.pathname);
  }
  const [withoutQuery] = trimmed.split(/[?#]/);
  let normalized = `/${withoutQuery}`.replace(/\/{2,}/g, '/');
  const lastSegment = normalized.split('/').filter(Boolean).pop() ?? '';
  const looksLikeFile = lastSegment.includes('.');
  if (!looksLikeFile && !normalized.endsWith('/')) {
    normalized = `${normalized}/`;
  }
  return `${SITE_URL}${normalized}`;
}

/** XML 特殊字符转义 */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** 将 YYYY-MM-DD 转为合法 RFC-822 UTC 日期字符串（用于 RSS pubDate） */
export function toRfc822Date(dateStr: string): string {
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const d = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 0, 0, 0));
    if (!Number.isNaN(d.getTime())) return d.toUTCString();
  }
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) return parsed.toUTCString();
  return new Date().toUTCString();
}

/** 序列化 JSON-LD 并转义 `<` 防止脚本闭合注入 */
export function serializeJsonLd(
  data: Record<string, unknown> | Array<Record<string, unknown>>
): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

interface HomeJsonLdParams {
  name: string;
  alternateName: string;
  jobTitle: string;
  description: string;
  email: string;
  github: string;
  apify: string;
  devto: string;
  collaborations: Collaboration[];
  caseStudies?: CaseStudy[];
  principles?: Principle[];
}

/** 构造中文首页 JSON-LD @graph */
export function buildHomeJsonLdZh(params: HomeJsonLdParams): Record<string, unknown> {
  const siteUrl = `${SITE_URL}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: siteUrl,
        name: '轩辕李 | AI 产品架构顾问',
        alternateName: 'Xuanyuan Li',
        description: params.description,
        inLanguage: 'zh-CN',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: params.name,
        alternateName: params.alternateName,
        jobTitle: params.jobTitle,
        description: params.description,
        url: siteUrl,
        image: DEFAULT_OG_IMAGE,
        email: `mailto:${params.email}`,
        sameAs: [params.github, params.apify, params.devto],
        knowsAbout: [
          'AI 产品架构',
          'AI 工程化',
          '全栈系统架构',
          '数据抓取与反爬工程',
          '自动化数据管道',
          'Apify Actors',
          'MCP (Model Context Protocol)',
          'Java / Spring Boot',
          'TypeScript / Node.js',
          '遗留系统改造',
          'Docker / Kubernetes / Nginx',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ZH_ID,
        name: '轩辕李 · AI 产品架构与工程顾问',
        url: siteUrl,
        description: params.description,
        areaServed: 'Worldwide',
        availableLanguage: ['zh-CN', 'en'],
        provider: { '@id': PERSON_ID },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: '开放合作方式',
          itemListElement: params.collaborations.map((item, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: `${item.painPoint} ${item.deliverables}`,
            },
          })),
        },
      },
    ],
  };
}

/** 构造英文首页 JSON-LD @graph */
export function buildHomeJsonLdEn(params: HomeJsonLdParams): Record<string, unknown> {
  const enUrl = `${SITE_URL}/en/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Xuanyuan Li | AI Product Architect',
        alternateName: '轩辕李',
        description: params.description,
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: params.name,
        alternateName: params.alternateName,
        jobTitle: params.jobTitle,
        description: params.description,
        url: `${SITE_URL}/`,
        image: DEFAULT_OG_IMAGE,
        email: `mailto:${params.email}`,
        sameAs: [params.github, params.apify, params.devto],
        knowsAbout: [
          'AI Product Architecture',
          'AI-Native Engineering Workflows',
          'Full-Stack System Architecture',
          'Production Data Pipelines',
          'Anti-Bot Web Scraping',
          'Custom Apify Actors',
          'MCP (Model Context Protocol)',
          'n8n Automation',
          'Java / Spring Boot',
          'TypeScript / Node.js',
          'Legacy System Modernization',
          'Docker / Kubernetes / Nginx',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_EN_ID,
        name: 'Xuanyuan Li — AI Product Architecture & Data Pipeline Advisory',
        url: enUrl,
        description: params.description,
        areaServed: 'Worldwide',
        availableLanguage: ['en', 'zh-CN'],
        provider: { '@id': PERSON_ID },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Collaboration Services',
          itemListElement: params.collaborations.map((item, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: `${item.painPoint} ${item.deliverables}`,
            },
          })),
        },
      },
    ],
  };
}

/** 构造思考列表页 CollectionPage JSON-LD */
export function buildThoughtsCollectionJsonLd(
  thoughts: Array<{ slug: string; title: string; date: string; excerpt: string }>,
  description: string
): Record<string, unknown> {
  const collectionUrl = toCanonicalUrl('/thoughts/');
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${collectionUrl}#collection`,
    url: collectionUrl,
    name: '思考碎片 | 轩辕李',
    description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': WEBSITE_ID },
    author: {
      '@id': PERSON_ID,
      '@type': 'Person',
      name: '轩辕李',
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: thoughts.length,
      itemListElement: thoughts.map((thought, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: toCanonicalUrl(`/thoughts/${thought.slug}/`),
        name: thought.title,
      })),
    },
  };
}

/** 构造思考详情页 BlogPosting JSON-LD */
export function buildThoughtPostingJsonLd(params: {
  title: string;
  description: string;
  datePublished: string;
  slug: string;
}): Record<string, unknown> {
  const canonicalUrl = toCanonicalUrl(`/thoughts/${params.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    headline: params.title,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.datePublished,
    url: canonicalUrl,
    image: DEFAULT_OG_IMAGE,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': WEBSITE_ID },
    author: {
      '@id': PERSON_ID,
      '@type': 'Person',
      name: '轩辕李',
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@id': PERSON_ID,
      '@type': 'Person',
      name: '轩辕李',
      url: `${SITE_URL}/`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };
}
