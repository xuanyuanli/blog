import type {
  Profile,
  NavItem,
  UpdateItem,
  Collaboration,
  CollaborationPrinciple,
  CaseStudy,
  Principle,
  FeaturedArchiveConfig,
} from '@/lib/types';

/** 个人信息与主定位配置 */
export const profile: Profile = {
  name: '轩辕李',
  eyebrow: '轩辕李的个人主页',
  tagline: 'AI 产品架构顾问',
  heroSubtitle: '让 AI 想法落地为跑得稳的产品',
  mantraLines: ['懂技术  懂产品  懂运维', '定架构  控成本  保落地'],
  bio: '深耕全栈架构与生产运维多年，如今专注协助团队与独立创业者完成 AI 产品从 0→1 的技术落地。复杂的数据抓取与自动化管道工程，是我交付中最锋利的一把刀。',
  avatar: '/images/avatar.png',
  avatarRole: '全栈架构师 · AI 产品实践者',
  statusBadge: '开放合作中',
  github: 'https://github.com/xuanyuanli',
  apify: 'https://apify.com/xuanyuan_labs',
  devto: 'https://dev.to/xuanyuanli',
  email: 'xuanyuanli999@gmail.com',
  archiveUrl: '/archive/',
};

/** 顶部导航（接口视角，中文序号韵律） */
export const navItems: NavItem[] = [
  { index: '一', label: '我是谁', href: '/#about' },
  { index: '二', label: '最新动态', href: '/#updates' },
  { index: '三', label: '与我合作', href: '/#collaborate' },
  { index: '四', label: '代表实战', href: '/#cases' },
  { index: '五', label: '思考与来路', href: '/#writing' },
  { index: '六', label: '联系我', href: '/#contact' },
];

/** 手动置顶/近况动态（会与 thoughts 与 VuePress 最新文章合并排序） */
export const manualUpdates: UpdateItem[] = [
  {
    id: 'apify-suite-live',
    date: '2026-12-31',
    title: '海外监管与招投标数据套件上线 Apify Store（附 MCP / n8n 模板）',
    source: 'dynamic',
    url: '/#cases',
  },
];

/** 4 种开放的合作方式 */
export const collaborations: Collaboration[] = [
  {
    id: 'ai-product-0-to-1',
    index: '01',
    title: 'AI 产品 0→1 架构咨询',
    painPoint: '想法和 Demo 已经有了，但模型选型、成本结构、评测闭环与上线路径还没想清楚。',
    engagement: '按阶段咨询或陪跑（2–6 周），梳理业务边界、架构分层、数据流与成本模型。',
    deliverables: '系统架构方案、关键风险清单、MVP 拆解路线图、核心链路原型评审。',
    audience: '独立创业者、新业务负责人、准备落地 AI 能力的产品团队',
  },
  {
    id: 'team-ai-engineering',
    index: '02',
    title: '研发团队 AI 工程化提效',
    painPoint: '团队已经用上 AI 编程工具，但代码质量起伏大、审核压力暴增、缺乏统一协作规范。',
    engagement: '专题工作坊 + 研发流程诊断，协助建立规则、工作流与代码评审门禁。',
    deliverables: '团队 AI 协作约定、Prompt/Agent 工作流模板、质量门禁与审码清单。',
    audience: '中小研发团队、Tech Lead、希望把 AI 编程纳入正式工程体系的管理者',
  },
  {
    id: 'data-pipeline-automation',
    index: '03',
    title: '复杂数据管道与自动化交付',
    painPoint: '需要稳定抓取高难度公开数据源、监管公告或动态站点，并直接对接业务系统或 AI Agent。',
    engagement: '按项目或里程碑定制交付，兼顾反爬策略、增量去重、监控告警与云端运行成本。',
    deliverables: '可运行的采集/管道源码、Apify / Docker 部署包、n8n 或 MCP 集成模板。',
    audience: '需要海外/行业公开数据监控、竞品追踪或 Agent 真实数据底座的团队',
  },
  {
    id: 'architecture-review',
    index: '04',
    title: '技术顾问 / 架构评审与交流',
    painPoint: '面临遗留系统改造、跨代框架升级（如 Spring Boot 3→4）或关键技术债决策，需要外部视角校准。',
    engagement: '单次深度评审或按月轻顾问，提供独立、坦诚且可执行的二线判断。',
    deliverables: '架构诊断备忘录、改造优先级排序、演进策略建议与线上复盘讨论。',
    audience: '正在做关键架构取舍的 CTO、架构师与一线工程师同行',
  },
];

/** 协作原则与边界 */
export const collaborationPrinciples: CollaborationPrinciple[] = [
  {
    title: '只接能落地的真实问题',
    description: '比起做炫酷的演示 PPT，我更关心方案能不能上线、能不能控住成本、三个月后还有没有人敢改。',
  },
  {
    title: '先对齐边界，再谈方案',
    description: '合作前把目标、周期、交付物与不做的事情说清楚。数据采集类需求严格遵守目标站点合规边界。',
  },
  {
    title: '交付可被团队接手的结果',
    description: '无论是代码、架构图还是工作流，都会保留清晰文档与交接路径，不制造新的黑盒依赖。',
  },
];

/** 代表实战（3 个有纵深的实战体系） */
export const caseStudies: CaseStudy[] = [
  {
    id: 'apify-data-pipelines',
    index: '01',
    role: '产品闭环',
    title: '海外监管与招投标数据产品套件',
    description:
      '面向欧美政府采购与监管公告打造的按量付费数据产品。封装官方 API 怪癖、增量状态追踪与结构化输出，通过 Apify Store 与 MCP / n8n 直接为 AI Agent 提供可靠数据燃料。',
    tags: ['Apify Store', 'Node.js', 'REST / XML', 'MCP', 'n8n'],
    highlights: [
      '已上线 EU TED、SEC EDGAR、UK Procurement 3 个商业化监控 Actor',
      '针对分页上限、隐式排序、节流与复杂 XML 解析构建工程化容错',
      '单次运行控制在 256 MB 级低内存调度，内置增量去重以控制边际成本',
      '配套开源 public-data-agent-recipes，提供开箱即用的 Agent 集成模板',
    ],
    links: [
      { label: 'Apify Store', url: 'https://apify.com/xuanyuan_labs' },
      { label: '集成模板库', url: 'https://github.com/xuanyuanli/public-data-agent-recipes' },
    ],
  },
  {
    id: 'scraping-engineering',
    index: '02',
    role: '数据工程',
    title: '生产级反爬与自动化采集底座',
    description:
      '长期沉淀面向复杂动态站点的无头浏览器池化调度、反检测工程与周期性监测实战，关注长周期无人值守运行的稳定性、资源开销与合规边界。',
    tags: ['Playwright', 'Anti-Bot', 'Data Pipeline', 'Automation'],
    highlights: [
      'playwright-stealth-pool：面向并发场景的浏览器实例池与反检测封装',
      'rent-radar：长期稳定运行的房源增量监测与异常告警实践',
      '系统化总结网络抓包调试、风控博弈与低成本采集方法论',
    ],
    links: [
      { label: 'playwright-stealth-pool', url: 'https://github.com/xuanyuanli/playwright-stealth-pool' },
      { label: 'rent-radar', url: 'https://github.com/xuanyuanli/rent-radar' },
      { label: '方法论长文', url: '/archive/pages/anti-scraping-defense-practice/' },
    ],
  },
  {
    id: 'architecture-and-ops',
    index: '03',
    role: '架构与运维',
    title: '企业架构演进与个人运维自动化工程',
    description:
      '涵盖多模块后端跨代升级、遗留系统渐进现代化改造，以及 Docker / K8s / Nginx / 自研 CLI 工具链的完整交付闭环——把“开发—部署—演进”做成可重复的工程资产。',
    tags: ['Java / Spring Boot 4', '遗留系统改造', 'Docker / K8s', 'Nginx', 'CLI 自动化'],
    highlights: [
      '完成多模块生产系统 Spring Boot 3 → 4（JDK 25）跨代升级与契约测试兜底',
      '沉淀基于认知负载与绞杀者模式的遗留系统现代化改造实践框架',
      '搭建个人自动化运维与双站静态发布体系，追求低心智负担与稳定回滚',
    ],
    links: [
      { label: 'Boot 4 迁移实战', url: '/archive/pages/spring-boot-3-to-4-migration/' },
      { label: '遗留系统改造指南', url: '/archive/pages/legacy-system-modernization/' },
    ],
  },
];

/** 核心判断（融合 AI 编程洞察与产品/架构/运维判断） */
export const principles: Principle[] = [
  {
    id: 'intent-precision',
    index: '01',
    title: '意图精度是新的类型系统',
    description:
      '传统编程靠类型约束代码，AI 时代靠意图约束产出。需求与边界说不清，代码生成越快，返工和失控也越快。',
  },
  {
    id: 'review-bottleneck',
    index: '02',
    title: '生成越快，判断与审码越贵',
    description:
      'AI 把编码门槛拉低，却把审核门槛拉高。看不懂的代码管不了，真正的吞吐量瓶颈始终是人的架构判断力。',
  },
  {
    id: 'real-capability-agent',
    index: '03',
    title: '没有真实执行能力的 Agent 只是表演',
    description:
      '好的 AI 产品不靠多角色对话炫技，而靠真实的数据管道、工具权限、沙盒执行和可验证的状态改变。',
  },
  {
    id: 'cost-and-ops',
    index: '04',
    title: '能跑通 Demo 不算产品，跑得稳才算',
    description:
      '从模型调用成本、内存开销到增量容错与回滚机制，架构与运维能力决定了 AI 想法能否熬过上线后的第 90 天。',
  },
  {
    id: 'commander',
    index: '05',
    title: '从亲手写每一行，转向设计协作系统',
    description:
      '技术人的价值重心正转向规则、工作流、质量门禁与关键取舍——把 80% 交给 AI 执行，亲手守住决定成败的 20%。',
  },
];

/** 精选旧博客长文配置（由构建期从 ../vuepress/docs/ 真实抓取元数据） */
export const featuredArchivePermalinks: FeaturedArchiveConfig[] = [
  {
    permalink: '/pages/spring-boot-3-to-4-migration/',
    label: '升级演进',
    note: '多模块生产系统从 Boot 3.5 到 4.1 的真实排坑复盘',
  },
  {
    permalink: '/pages/legacy-system-modernization/',
    label: '架构改造',
    note: '围绕认知负载与假设驱动的老系统演进策略',
  },
  {
    permalink: '/pages/anti-scraping-defense-practice/',
    label: '数据工程',
    note: '成本博弈、纵深防线与合规采集工程全景',
  },
  {
    permalink: '/pages/architect-growth-collaboration/',
    label: '产研协作',
    note: '架构师成长阶段、能力模型与高效协作约定',
  },
  {
    permalink: '/pages/ai-programming-collaboration-liurun/',
    label: 'AI 协作',
    note: '走出蜜月期后，人与 AI 编程工具的真实分工',
  },
];

/** 来信参考模板 */
export const contactTemplatePrompts = [
  {
    step: '01',
    title: '你的业务或产品阶段',
    hint: '比如：想法验证期 / 已有 Demo 待上线 / 存量系统改造',
  },
  {
    step: '02',
    title: '目前最卡住的核心问题',
    hint: '比如：架构选型、数据采集稳定性、成本失控或 AI 研发质量',
  },
  {
    step: '03',
    title: '期望时间与合作形式',
    hint: '比如：单次诊断沟通、阶段顾问陪跑或按项目交付',
  },
];
