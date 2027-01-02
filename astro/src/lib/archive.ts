import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { ArchiveData, ArchivePost, DomainStat, FeaturedArchiveConfig } from '@/lib/types';

/** 扫描时跳过的顶层或特殊目录 */
const EXCLUDED_DIRS = new Set([
  '.vuepress',
  '00.目录页',
  '@pages',
  '05.关于',
  '06.收藏夹',
]);

/** 归入「交付、运维与安全」知识域的 03.架构/ 子目录 */
const OPS_SUBDIRS = new Set([
  '04.操作系统',
  '05.计算机网络',
  '07.软件测试',
  '08.持续交付',
  '18.安全',
]);

/** VuePress 部署基础路径 */
const ARCHIVE_BASE = '/archive';

/** 规范化 permalink，确保拼接后以 /archive/ 开头且不存在双斜杠 */
export function normalizeArchiveUrl(permalink: string): string {
  const cleaned = permalink.trim().replace(/^\/+/, '');
  if (!cleaned) return `${ARCHIVE_BASE}/`;
  return `${ARCHIVE_BASE}/${cleaned}`;
}

/** 规范化 permalink 键用于查找（保证前后斜杠一致） */
function normalizePermalinkKey(permalink: string): string {
  const trimmed = permalink.trim().replace(/^\/+/, '').replace(/\/+$/, '');
  return trimmed ? `/${trimmed}/` : '/';
}

/** 将 YAML 日期安全格式化为 YYYY-MM-DD（避免时区偏移导致日期回退一天） */
function formatDate(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    const y = raw.getUTCFullYear();
    const m = String(raw.getUTCMonth() + 1).padStart(2, '0');
    const d = String(raw.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  if (typeof raw === 'string') {
    const match = raw.trim().match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (match) {
      return `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`;
    }
  }
  return '';
}

/** 递归扫描 Markdown 文件 */
function walkMarkdownFiles(dir: string, docsRoot: string, out: string[]): void {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      walkMarkdownFiles(fullPath, docsRoot, out);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(fullPath);
    }
  }
}

/** 根据相对路径判断所属知识域 */
function classifyDomain(relPath: string): 'arch' | 'backend' | 'frontend' | 'ops' | null {
  const parts = relPath.split(path.sep);
  const top = parts[0];
  if (top === '01.后端') return 'backend';
  if (top === '02.前端') return 'frontend';
  if (top === '03.架构') {
    const sub = parts[1] ?? '';
    return OPS_SUBDIRS.has(sub) ? 'ops' : 'arch';
  }
  return null;
}

let cachedArchiveData: ArchiveData | null = null;

/** 空归档降级数据 */
function createEmptyArchiveData(): ArchiveData {
  return {
    totalCount: 0,
    sinceYear: 2018,
    recentArchivePosts: [],
    domainStats: [
      {
        id: 'arch',
        index: '01',
        title: '架构设计与工程演进',
        url: '/archive/framework/',
        count: 0,
        keywords: '高可用 · DDD · 遗留改造 · 中间件 · AI 实践',
        description: '覆盖系统演进、代码质量、数据库选型、消息队列与工程协作心得。',
      },
      {
        id: 'backend',
        index: '02',
        title: '后端与数据工程',
        url: '/archive/server/',
        count: 0,
        keywords: 'Java · Spring Boot · JVM · Go · 数据采集',
        description: '多年生产级服务端沉淀，包含跨代升级、并发模型与性能排查实战。',
      },
      {
        id: 'frontend',
        index: '03',
        title: '前端与界面工程',
        url: '/archive/web/',
        count: 0,
        keywords: 'TypeScript · Node.js · 工程化 · 浏览器原理',
        description: '从前端框架到 Node.js 工具链，支撑完整的端到端产品交付能力。',
      },
      {
        id: 'ops',
        index: '04',
        title: '交付、运维与安全',
        url: '/archive/framework/delivery/',
        count: 0,
        keywords: 'Docker · K8s · CI/CD · 反爬与风控 · 网络抓包',
        description: '让系统不仅写得出来，更能在真实生产环境下低成本、稳健运行。',
      },
    ],
    allPosts: [],
  };
}

/**
 * 构建期扫描 ../vuepress/docs/ 聚合技术知识库数据
 * 若目录不存在或读取异常，优雅降级返回空数据，避免构建崩溃
 */
export function getArchiveData(): ArchiveData {
  if (cachedArchiveData) return cachedArchiveData;

  const docsDir = path.resolve(process.cwd(), '../vuepress/docs');
  if (!fs.existsSync(docsDir)) {
    cachedArchiveData = createEmptyArchiveData();
    return cachedArchiveData;
  }

  const files: string[] = [];
  try {
    walkMarkdownFiles(docsDir, docsDir, files);
  } catch {
    cachedArchiveData = createEmptyArchiveData();
    return cachedArchiveData;
  }

  const posts: ArchivePost[] = [];
  const counts = { arch: 0, backend: 0, frontend: 0, ops: 0 };
  let minYear = new Date().getFullYear();

  for (const filePath of files) {
    let raw = '';
    try {
      raw = fs.readFileSync(filePath, 'utf8');
    } catch {
      continue;
    }

    const { data } = matter(raw);
    if (data.article === false) continue;
    if (data.pageComponent) continue;
    if (typeof data.title !== 'string' || !data.title.trim()) continue;
    if (typeof data.permalink !== 'string' || !data.permalink.trim()) continue;

    const relativePath = path.relative(docsDir, filePath);
    const date = formatDate(data.date);
    if (date) {
      const year = Number.parseInt(date.slice(0, 4), 10);
      if (Number.isFinite(year) && year >= 2000 && year < minYear) {
        minYear = year;
      }
    }

    const categories = Array.isArray(data.categories)
      ? data.categories.map((c: unknown) => String(c).trim()).filter(Boolean)
      : [];
    const topCategory = categories[0] ?? '技术沉淀';

    const domain = classifyDomain(relativePath);
    if (domain) {
      counts[domain] += 1;
    }

    posts.push({
      title: data.title.trim(),
      date,
      permalink: data.permalink.trim(),
      url: normalizeArchiveUrl(data.permalink),
      categories,
      topCategory,
      relativePath: relativePath.replace(/\\/g, '/'),
    });
  }

  const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  const domainStats: DomainStat[] = [
    {
      id: 'arch',
      index: '01',
      title: '架构设计与工程演进',
      url: '/archive/framework/',
      count: counts.arch,
      keywords: '高可用 · DDD · 遗留改造 · 中间件 · AI 实践',
      description: '覆盖系统演进、代码质量、数据库选型、消息队列与工程协作心得。',
    },
    {
      id: 'backend',
      index: '02',
      title: '后端与数据工程',
      url: '/archive/server/',
      count: counts.backend,
      keywords: 'Java · Spring Boot · JVM · Go · 数据采集',
      description: '多年生产级服务端沉淀，包含跨代升级、并发模型与性能排查实战。',
    },
    {
      id: 'frontend',
      index: '03',
      title: '前端与界面工程',
      url: '/archive/web/',
      count: counts.frontend,
      keywords: 'TypeScript · Node.js · 工程化 · 浏览器原理',
      description: '从前端框架到 Node.js 工具链，支撑完整的端到端产品交付能力。',
    },
    {
      id: 'ops',
      index: '04',
      title: '交付、运维与安全',
      url: '/archive/framework/delivery/',
      count: counts.ops,
      keywords: 'Docker · K8s · CI/CD · 反爬与风控 · 网络抓包',
      description: '让系统不仅写得出来，更能在真实生产环境下低成本、稳健运行。',
    },
  ];

  cachedArchiveData = {
    totalCount: posts.length,
    sinceYear: posts.length > 0 ? minYear : 2018,
    recentArchivePosts: sortedPosts,
    domainStats,
    allPosts: sortedPosts,
  };

  return cachedArchiveData;
}

/** 按 permalink 精准检索 VuePress 基石长文 */
export function getArchivePostByPermalink(permalink: string): ArchivePost | null {
  const targetKey = normalizePermalinkKey(permalink);
  const { allPosts } = getArchiveData();
  return allPosts.find((post) => normalizePermalinkKey(post.permalink) === targetKey) ?? null;
}

/** 批量解析首页精选长文配置，自动忽略失效条目 */
export function getFeaturedArchivePosts(
  configs: FeaturedArchiveConfig[]
): Array<ArchivePost & { label: string; note: string }> {
  const results: Array<ArchivePost & { label: string; note: string }> = [];
  for (const cfg of configs) {
    const found = getArchivePostByPermalink(cfg.permalink);
    if (!found) continue;
    results.push({
      ...found,
      label: cfg.label,
      note: cfg.note,
    });
  }
  return results;
}
