/** 站点核心类型定义 */

/** 个人信息 */
export interface Profile {
  /** 显示名称 */
  name: string;
  /** 首页顶部引子 */
  eyebrow: string;
  /** 核心职业定位标题 */
  tagline: string;
  /** 副标题宣言 */
  heroSubtitle: string;
  /** 两行韵律宣言 */
  mantraLines: string[];
  /** 简短自我介绍 */
  bio: string;
  /** 头像路径 */
  avatar: string;
  /** 头像下方角色标注 */
  avatarRole: string;
  /** 合作状态徽章 */
  statusBadge: string;
  /** GitHub 链接 */
  github: string;
  /** Apify Store 链接 */
  apify: string;
  /** Dev.to 链接 */
  devto: string;
  /** 邮箱 */
  email: string;
  /** 旧博客归档路径 */
  archiveUrl: string;
}

/** 导航项 */
export interface NavItem {
  /** 中文序号（一、二、三...） */
  index: string;
  /** 显示文本 */
  label: string;
  /** 锚点或路径 */
  href: string;
}

/** 动态条目来源类型 */
export type UpdateSource = 'dynamic' | 'thought' | 'archive';

/** 首页最新动态条目 */
export interface UpdateItem {
  /** 唯一标识 */
  id: string;
  /** 完整日期 YYYY-MM-DD */
  date: string;
  /** 标题 */
  title: string;
  /** 来源标签 */
  source: UpdateSource;
  /** 跳转地址 */
  url: string;
  /** 是否新窗口打开 */
  external?: boolean;
}

/** 合作方式 */
export interface Collaboration {
  /** 唯一标识 */
  id: string;
  /** 序号 */
  index: string;
  /** 标题 */
  title: string;
  /** 面向痛点 */
  painPoint: string;
  /** 介入方式 */
  engagement: string;
  /** 预期交付物 */
  deliverables: string;
  /** 适合对象 */
  audience: string;
}

/** 协作原则/边界 */
export interface CollaborationPrinciple {
  /** 标题 */
  title: string;
  /** 说明 */
  description: string;
}

/** 案例外部或内部链接 */
export interface CaseStudyLink {
  /** 链接显示文本 */
  label: string;
  /** 链接地址 */
  url: string;
}

/** 代表实战案例 */
export interface CaseStudy {
  /** 唯一标识 */
  id: string;
  /** 序号 */
  index: string;
  /** 角色/维度标签 */
  role: string;
  /** 案例标题 */
  title: string;
  /** 案例描述 */
  description: string;
  /** 技术与能力标签 */
  tags: string[];
  /** 核心亮点 */
  highlights: string[];
  /** 相关链接 */
  links?: CaseStudyLink[];
}

/** 核心判断 */
export interface Principle {
  /** 唯一标识 */
  id: string;
  /** 序号 */
  index: string;
  /** 判断标题 */
  title: string;
  /** 阐释 */
  description: string;
}

/** 精选旧博客长文配置 */
export interface FeaturedArchiveConfig {
  /** VuePress permalink（如 /pages/xxx/） */
  permalink: string;
  /** 可选主题标签 */
  label: string;
  /** 可选推荐语 */
  note: string;
}

/** 思考碎片 */
export interface Thought {
  /** URL slug */
  slug: string;
  /** 标题 */
  title: string;
  /** 发布日期 YYYY-MM-DD */
  date: string;
  /** 摘要 */
  excerpt: string;
  /** 正文内容 (Markdown) */
  content: string;
}

/** VuePress 归档文章元数据 */
export interface ArchivePost {
  /** 标题 */
  title: string;
  /** 日期 YYYY-MM-DD */
  date: string;
  /** 原始 permalink */
  permalink: string;
  /** 规范化后的线上 URL（带 /archive 前缀且无双斜杠） */
  url: string;
  /** 分类路径 */
  categories: string[];
  /** 一级分类 */
  topCategory: string;
  /** 相对 docs/ 目录路径 */
  relativePath: string;
}

/** 知识域统计卡片 */
export interface DomainStat {
  /** 唯一标识 */
  id: string;
  /** 序号 */
  index: string;
  /** 知识域名称 */
  title: string;
  /** 入口 URL */
  url: string;
  /** 准确篇数 */
  count: number;
  /** 核心关键词 */
  keywords: string;
  /** 简短说明 */
  description: string;
}

/** VuePress 归档聚合数据 */
export interface ArchiveData {
  /** 有效文章总数 */
  totalCount: number;
  /** 最早年份 */
  sinceYear: number;
  /** 最新文章列表（按日期倒序） */
  recentArchivePosts: ArchivePost[];
  /** 4 大技术知识域统计 */
  domainStats: DomainStat[];
  /** 全量有效文章（供按 permalink 检索） */
  allPosts: ArchivePost[];
}
