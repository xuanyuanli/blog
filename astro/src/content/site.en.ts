import type {
  Profile,
  NavItem,
  Collaboration,
  CollaborationPrinciple,
  CaseStudy,
  Principle,
} from '@/lib/types';

export interface ActiveUpdateEn {
  id: string;
  tag: string;
  meta: string;
  tone: 'accent' | 'neutral' | 'sage';
  title: string;
  url: string;
  external?: boolean;
}

export interface EnglishResourceLink {
  label: string;
  meta: string;
  description: string;
  url: string;
}

export const seoMetaEn = {
  title: 'Xuanyuan Li | AI Product Architect',
  description:
    'Personal interface of Xuanyuan Li — AI Product Architect & full-stack engineer with 10+ years in backend systems, production data pipelines, custom Apify Actors, and MCP/Agent integration.',
  keywords:
    'Xuanyuan Li,AI Product Architect,Apify Actor Developer,Production Data Pipelines,Anti-Bot Scraping,MCP Integration,AI Engineering Consultant,Full-Stack Architect',
};

export const profileEn: Profile = {
  name: 'Xuanyuan Li',
  eyebrow: 'XUANYUAN LI · PERSONAL INTERFACE',
  tagline: 'AI Product Architect',
  heroSubtitle: 'Turning AI ideas into reliable, production-grade products',
  mantraLines: [
    'Full-Stack Architecture · Product Thinking · Production Ops',
    'Clear Scope · Predictable Cost · Shipped Systems',
  ],
  bio: 'With 10+ years across backend/full-stack engineering and production ops, I help founders and product teams ship AI products from 0→1—grounded in clean architecture, cost discipline, and resilient execution. Hard production data pipelines, anti-bot scraping, and MCP/Agent integrations are the sharpest tools in my kit.',
  avatar: '/images/avatar.png',
  avatarRole: 'Full-Stack Architect · AI Builder',
  statusBadge: 'Open for Collaborations',
  github: 'https://github.com/xuanyuanli',
  apify: 'https://apify.com/xuanyuan_labs',
  devto: 'https://dev.to/xuanyuanli',
  email: 'xuanyuanli999@gmail.com',
  archiveUrl: '/archive/',
};

export const navItemsEn: NavItem[] = [
  { index: '01', label: 'About', href: '#about' },
  { index: '02', label: 'Updates', href: '#updates' },
  { index: '03', label: 'Work With Me', href: '#collaborate' },
  { index: '04', label: 'Work', href: '#cases' },
  { index: '05', label: 'Principles', href: '#writing' },
  { index: '06', label: 'Contact', href: '#contact' },
];

export const activeUpdatesEn: ActiveUpdateEn[] = [
  {
    id: 'apify-regulatory-suite',
    tag: 'Product',
    meta: '2026.12',
    tone: 'accent',
    title: '3 regulatory & procurement data Actors live on Apify Store (EU TED, SEC EDGAR, UK)',
    url: '#cases',
  },
  {
    id: 'public-data-agent-recipes',
    tag: 'Open Source',
    meta: 'MCP / n8n',
    tone: 'neutral',
    title: 'public-data-agent-recipes: drop-in MCP & n8n templates for public regulatory feeds',
    url: 'https://github.com/xuanyuanli/public-data-agent-recipes',
    external: true,
  },
  {
    id: 'playwright-stealth-pool',
    tag: 'Tooling',
    meta: 'Anti-Bot',
    tone: 'sage',
    title: 'playwright-stealth-pool: concurrent browser pool & anti-detection wrapper',
    url: 'https://github.com/xuanyuanli/playwright-stealth-pool',
    external: true,
  },
  {
    id: 'rent-radar',
    tag: 'System',
    meta: 'Pipeline',
    tone: 'neutral',
    title: 'rent-radar: long-running incremental listing monitor with anomaly alerting',
    url: 'https://github.com/xuanyuanli/rent-radar',
    external: true,
  },
  {
    id: 'devto-field-notes',
    tag: 'Writing',
    meta: 'Dev.to',
    tone: 'sage',
    title: 'English field notes on production scraping, Apify engineering & AI systems',
    url: 'https://dev.to/xuanyuanli',
    external: true,
  },
];

export const collaborationsEn: Collaboration[] = [
  {
    id: 'ai-product-0-to-1',
    index: '01',
    title: 'AI Product 0→1 Architecture & Advisory',
    painPoint:
      'You have a thesis or prototype, yet model choice, unit economics, eval loops, and a production rollout plan are still fuzzy.',
    engagement:
      'Scoped 2–6 week advisory or hands-on sprint mapping system boundaries, data flows, failure modes, and cost guardrails.',
    deliverables:
      'Architecture blueprint, risk & cost register, MVP execution roadmap, and critical-path prototype reviews.',
    audience: 'Founders, product leads, and small teams moving an AI concept into production',
  },
  {
    id: 'data-pipelines-apify',
    index: '02',
    title: 'Production Data Pipelines & Custom Apify Actors',
    painPoint:
      'You need resilient extraction from tricky public portals, regulatory filings, or dynamic sites—wired straight into your app or AI agent.',
    engagement:
      'Milestone-based build covering anti-bot handling, incremental state, retries, observability, and tight memory/compute budgets.',
    deliverables:
      'Production-ready source code, Apify / Docker deployment package, plus MCP or n8n integration templates.',
    audience: 'AI agent builders, B2B data teams, and companies monitoring public or market feeds',
  },
  {
    id: 'ai-native-workflows',
    index: '03',
    title: 'AI-Native Engineering Workflows',
    painPoint:
      'Engineers already use AI coding tools daily, but code quality swings wildly, review load spikes, and team conventions drift.',
    engagement:
      'Focused workflow audit and hands-on enablement to formalize rules, agent recipes, and pragmatic quality gates.',
    deliverables:
      'Team AI engineering playbook, reusable Prompt/Agent templates, and review checklists developers actually use.',
    audience: 'Engineering managers, tech leads, and lean product teams adopting AI-assisted delivery',
  },
  {
    id: 'architecture-review',
    index: '04',
    title: 'Architecture Review & Technical Advisory',
    painPoint:
      'You face a high-stakes upgrade (e.g., Spring Boot 3→4), legacy untangling, or persistent tech debt and want a candid second opinion.',
    engagement:
      'One-off deep architectural review or lightweight monthly retainer for independent, execution-ready trade-off analysis.',
    deliverables:
      'Written diagnostic memo, prioritized remediation sequence, migration strategy, and live follow-up walkthrough.',
    audience: 'CTOs, principal engineers, and teams navigating critical architecture decisions',
  },
];

export const collaborationPrinciplesEn: CollaborationPrinciple[] = [
  {
    title: 'Production over slideware',
    description:
      'I care less about flashy demos and more about whether a system ships cleanly, holds its budget, and stays maintainable 90 days later.',
  },
  {
    title: 'Explicit scope & compliance',
    description:
      'Goals, timelines, deliverables, and non-goals are written down up front. Data-collection work respects clear target-site and legal boundaries.',
  },
  {
    title: 'Clean handoff, zero lock-in',
    description:
      'Code, architecture docs, and workflows are built to be owned by your team—no fragile black boxes or artificial dependencies.',
  },
];

export const caseStudiesEn: CaseStudy[] = [
  {
    id: 'apify-regulatory-suite',
    index: '01',
    role: 'Product',
    title: 'Regulatory & Public Procurement Data Suite (Apify Store)',
    description:
      'A suite of commercial, pay-per-usage data Actors for European and US public filings. Each Actor wraps quirky official APIs, tracks incremental state, and outputs clean structured records ready for MCP servers and n8n agent workflows.',
    tags: ['Apify Store', 'Node.js', 'REST / XML', 'MCP', 'n8n'],
    highlights: [
      '3 commercial monitoring Actors live: EU TED, SEC EDGAR, and UK Procurement',
      'Hardened against pagination caps, implicit sort bugs, rate limits, and messy XML',
      'Engineered for 256 MB low-memory incremental runs with deduplication to cap marginal cost',
      'Paired with open-source public-data-agent-recipes for turnkey MCP & n8n integration',
    ],
    links: [
      { label: 'Apify Store', url: 'https://apify.com/xuanyuan_labs' },
      { label: 'public-data-agent-recipes', url: 'https://github.com/xuanyuanli/public-data-agent-recipes' },
    ],
  },
  {
    id: 'anti-bot-collection-stack',
    index: '02',
    role: 'Data Engineering',
    title: 'Production Anti-Bot & Automated Collection Stack',
    description:
      'Battle-tested tooling for headless browser pooling, stealth hardening, and unattended periodic monitoring against dynamic targets—balanced for uptime, compute efficiency, and strict compliance boundaries.',
    tags: ['Playwright', 'Anti-Bot', 'Browser Pool', 'Automation'],
    highlights: [
      'playwright-stealth-pool: pooled browser lifecycle management with anti-detection defaults',
      'rent-radar: long-running incremental listing monitor with anomaly detection & alerts',
      'Field-tested playbooks covering network inspection, risk trade-offs, and low-cost scheduling',
    ],
    links: [
      { label: 'playwright-stealth-pool', url: 'https://github.com/xuanyuanli/playwright-stealth-pool' },
      { label: 'rent-radar', url: 'https://github.com/xuanyuanli/rent-radar' },
      { label: 'Defense Essay (CN)', url: '/archive/pages/anti-scraping-defense-practice/' },
    ],
  },
  {
    id: 'enterprise-modernization-ops',
    index: '03',
    role: 'Architecture & Ops',
    title: 'Enterprise Modernization & Lean Ops Engineering',
    description:
      'End-to-end delivery spanning multi-module JVM platform upgrades, incremental legacy modernization, and lean self-hosted infrastructure—turning build, deploy, and rollback into repeatable engineering assets.',
    tags: ['Java / Spring Boot 4', 'JDK 25', 'Docker / K8s', 'Nginx', 'CLI Ops'],
    highlights: [
      'Led multi-module production migration from Spring Boot 3 → 4 (JDK 25) backed by contract tests',
      'Applied cognitive-load mapping and strangler-fig patterns for safe legacy modernization',
      'Built personal deployment CLIs and dual-site static release workflows with fast rollback',
    ],
    links: [
      { label: 'Boot 4 Migration (CN)', url: '/archive/pages/spring-boot-3-to-4-migration/' },
      { label: 'Legacy Modernization (CN)', url: '/archive/pages/legacy-system-modernization/' },
    ],
  },
];

export const principlesEn: Principle[] = [
  {
    id: 'intent-type-system',
    index: '01',
    title: 'Intent precision is the new type system',
    description:
      'Types used to constrain code; clear intent constrains AI output. Fuzzy scope just lets you ship rework faster.',
  },
  {
    id: 'review-is-the-bottleneck',
    index: '02',
    title: 'Generation is cheap; judgment is expensive',
    description:
      'AI compresses typing time while raising the bar on code review. You cannot govern code you do not understand.',
  },
  {
    id: 'real-tool-agents',
    index: '03',
    title: 'Agents without real tools are theater',
    description:
      'Useful AI systems win on reliable data feeds, real execution permissions, and verifiable state changes—not role-play prompts.',
  },
  {
    id: 'demo-vs-production',
    index: '04',
    title: 'A passing demo is not a product',
    description:
      'Token cost, memory footprint, idempotency, and rollback paths decide whether an AI product survives past day 90.',
  },
  {
    id: 'design-the-system',
    index: '05',
    title: 'Design the delivery system, not every line',
    description:
      'Senior leverage moves to rules, workflows, and quality gates—delegate the routine 80%, own the decisive 20%.',
  },
];

export const englishResources: EnglishResourceLink[] = [
  {
    label: 'Dev.to',
    meta: '@xuanyuanli',
    description: 'English engineering notes on scraping, Apify Actors, and AI system architecture.',
    url: 'https://dev.to/xuanyuanli',
  },
  {
    label: 'GitHub',
    meta: '@xuanyuanli',
    description: 'Open-source tooling, automation stacks, and production reference repos.',
    url: 'https://github.com/xuanyuanli',
  },
  {
    label: 'public-data-agent-recipes',
    meta: 'MCP / n8n',
    description: 'Ready-to-run integration templates connecting regulatory Actors to AI agents.',
    url: 'https://github.com/xuanyuanli/public-data-agent-recipes',
  },
  {
    label: 'playwright-stealth-pool',
    meta: 'Node.js',
    description: 'Browser instance pooling and anti-detection wrapper for concurrent extraction.',
    url: 'https://github.com/xuanyuanli/playwright-stealth-pool',
  },
];

export const domainLabelsEn: Record<string, { title: string; keywords: string }> = {
  arch: {
    title: 'Architecture & Evolution',
    keywords: 'DDD · Legacy Modernization · Distributed Systems · AI',
  },
  backend: {
    title: 'Backend & Data',
    keywords: 'Java · Spring Boot · JVM · Go · Scraping',
  },
  frontend: {
    title: 'Frontend & Web',
    keywords: 'TypeScript · Node.js · Tooling · Browser Internals',
  },
  ops: {
    title: 'DevOps & Security',
    keywords: 'Docker · K8s · CI/CD · Anti-Bot · Networking',
  },
};

export const contactChannelsEn = [
  {
    label: 'GitHub',
    handle: '@xuanyuanli',
    url: profileEn.github,
    note: 'Open-source tools, MCP recipes & repos',
  },
  {
    label: 'Apify Store',
    handle: 'xuanyuan_labs',
    url: profileEn.apify,
    note: 'Commercial regulatory data Actors',
  },
  {
    label: 'Dev.to',
    handle: '@xuanyuanli',
    url: profileEn.devto,
    note: 'English field notes & deep dives',
  },
];

export const contactTemplatePromptsEn = [
  {
    step: '01',
    title: 'Your product or project stage',
    hint: 'e.g., early thesis, working demo ready for production, or an existing system scaling up',
  },
  {
    step: '02',
    title: 'Core bottleneck or goal',
    hint: 'e.g., architecture trade-offs, resilient data extraction, Apify/MCP integration, or cost control',
  },
  {
    step: '03',
    title: 'Preferred format & timeline',
    hint: 'e.g., one-off review, 2–6 week advisory sprint, or milestone-based delivery',
  },
];
