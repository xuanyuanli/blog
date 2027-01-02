# AGENTS.md

本文件为 AI 编码代理在本仓库中工作时提供上下文和约定。仓库是个人博客项目，线上访问地址为 <https://xuanyuanli.cn>。

## 项目概览

这是一个多子项目博客仓库：

```text
.
├── astro/           # 新站，Astro + Tailwind CSS（个人可协作接口主站 + 英文单页 /en/）
├── vuepress/        # 旧博客，VuePress + vdoing 主题，持续生长的技术知识库（部署至 /archive/）
├── agents/          # Cursor CLI 调研编排（如 ai-bubble-playbook）
└── build.sh         # 服务器侧构建部署脚本
```

以下个人项目已迁移至同级仓库的 `../personal-assistant/`，不再位于本仓库：

- `../personal-assistant/personal-ops/`：个人运维 CLI（命令 `pops`）
- `../personal-assistant/nginx/`：Nginx 配置
- `../personal-assistant/vaultwarden/`：自建 Vaultwarden
- `../personal-assistant/weekly-rotation/`：ETF 周线轮动策略常驻服务（含回测）
- `../personal-assistant/stock-cli/`：A 股尾随止损 CLI（波动分级、止损线）

新站定位为 **AI 产品架构顾问 · 可协作接口**（中文主站 `/` + 英文单页 `/en/`），负责个人定位、合作方式、代表实战、近期动态与观点思考；旧站作为持续生长的**技术知识库**部署在 `/archive/`，并通过 Astro 构建期扫描与主站双向打通。

### 内容写作分工

- **Astro 新站（`astro/src/content/thoughts/` 与 `site.ts`）**：面向合作方、决策者与同行的观点思考、产品/架构判断、实战复盘与近期动态。
- **VuePress 技术知识库（`vuepress/docs/`）**：面向工程师与长期复用的体系化技术长文、迁移指南、底层原理与工程手册。

## 通用工作规则

- 主要内容语言为中文，除代码、命令和专有名词外，优先使用简体中文。
- 修改文章时，短代码、命令、关键字和 API 名称使用反引号包裹。
- VuePress 旧文章末尾通常保留 `**祝你变得更强!**`。
- 不要随意移动历史文章目录。VuePress 依赖目录结构、数字前缀和 frontmatter 生成导航与分类。
- 不要提交或写入服务器密码、私钥、Token 等敏感信息。部署工具的连接配置由 `personal-ops` 通过本地 `conf` 持久化管理（已自动迁移原 `blog-ops` 凭证）。
- 跨子项目改动时分别在对应目录安装依赖、运行命令，不要假设根目录存在统一的 npm 工作区。

## Astro 新站

目录：`astro/`

技术栈：

- Astro 5（纯 `.astro` 静态组件为主，零多余客户端 JS 运行时）
- TypeScript
- Tailwind CSS（暖宣纸白 `#FAF8F4` + 深炭黑 `#1C1917` + 暖陶土橙 `#D95B26` 编辑部风格）

常用命令：

```bash
cd astro
npm install
npm run dev
npm run build
npm run preview
```

关键目录与文件：

- `src/pages/index.astro`：中文首页（启用语言自动跳转与 `hreflang`）。
- `src/pages/en/index.astro`：英文单页协作接口（面向 Apify / GitHub / Dev.to 等海外访客，不反向跳转中文）。
- `src/pages/thoughts/`：思考碎片列表页与详情页。
- `src/components/`：纯 `.astro` 展示组件（`Navbar.astro` 支持 `lang="zh" | "en"`）。
- `src/layouts/BaseLayout.astro`：全站暖白基础布局、`hreflang`、根路径浏览器语言自动检测与 `a[data-lang-switch]` 偏好持久化脚本。
- `src/styles/globals.css`：本地 `Geist` 字体声明、全局暖纸媒样式与浅色 `.markdown-body` 排版（禁止引入国内可能阻塞首屏的 Google Fonts 外链）。
- `src/lib/archive.ts`：构建期只读扫描 `../vuepress/docs/` frontmatter，自动聚合文章总数、四大知识域篇数、最新动态与精选长文（目录缺失时优雅降级）。
- `src/content/thoughts/`：思考文章内容集合。
- `src/content/config.ts`：内容集合 schema。
- `src/content/site.ts`：中文站个人信息、导航、手动置顶动态、合作方式、实战案例、核心判断与精选长文 permalink 配置。
- `src/content/site.en.ts`：英文单页 `/en/` 的定位、动态、合作方式、实战案例与联系模板配置。
- `public/images/`：Astro 静态图片目录（如 `/images/avatar.png`）。

内容与开发约定：

- **静态资源路径避坑**：线上 Nginx 存在旧博客兼容规则 `location ~ ^/(assets|asset|img)/` 指向 `/var/www/blog-archive`。Astro 新站静态图片**禁止**放在 `public/img/`、`public/assets/` 或 `public/asset/`，统一放入 `public/images/`。
- **双语切换约定**：`localStorage` 键名为 `site-lang-pref`（`'zh' | 'en'`）。所有手动切换链接须带 `data-lang-switch="zh"` 或 `"en"`；仅根路径 `/` 启用首屏前自动语言跳转（忽略常见爬虫 UA），`/en/` 与 `/thoughts/*` 不做自动跳转。
- `thoughts` 文章需要包含 frontmatter：`title`、`date`、`excerpt`，可选 `path`。
- 中英文站点文案分别集中在 `src/content/site.ts` 与 `src/content/site.en.ts`，修改标语、动态、合作方式、案例或联系方式时优先检查这里。
- 新增页面或组件优先使用纯 `.astro` 组件，避免重新引入重型前端动效或把全站配置散落到组件内部。

## VuePress 旧博客

目录：`vuepress/`

技术栈：

- VuePress 1.9.10
- vuepress-theme-vdoing
- Node.js 18.x 到 20.x

常用命令：

```bash
cd vuepress
npm install
npm run dev
npm run build
```

其他脚本：

```bash
npm run editFm
npm run deploy
```

关键目录：

- `docs/01.后端/`：Java、Spring、JVM、企业应用等后端文章。
- `docs/02.前端/`：JavaScript、TypeScript、Node.js、浏览器和 Web API 等前端文章。
- `docs/03.架构/`：架构设计、分布式系统、安全、中间件、AI 等文章。
- `docs/00.目录页/`：目录聚合页。
- `docs/.vuepress/`：VuePress 配置、主题扩展、静态资源和样式。
- `utils/`：frontmatter 编辑、百度推送、FTP 同步等脚本。
- `project/spring-jdk17-demo/`：Java 17 / Spring Boot 示例项目。

内容与主题约定：

- 文章文件和目录大量使用数字前缀控制排序，新增或重命名时要保持当前命名风格。
- Markdown frontmatter 会影响分类、归档、导航、SEO，以及 Astro 主站构建期聚合（`title`、`date`、`permalink`、`categories`），新增或批量修改前优先查看相邻文章格式。
- 视觉与回流约定：`docs/.vuepress/styles/palette.styl` 与 `index.styl` 已与 Astro 主站统一为暖宣纸白 + 暖陶土橙（默认 `defaultMode: 'light'`），顶栏在 `docs/.vuepress/config.ts` 中保留 `← 返回主站` 与 `与我合作` 回流入口，修改主题时保持双站视觉一致。
- 优化文章时，保持作者原有中文表达风格，不要把文章改成生硬的模板化说明。

## personal-ops 运维工具

位置：`../personal-assistant/personal-ops/`（跨仓库的个人项目运维 CLI）

用途：本地构建、SSH 上传、Nginx 配置同步和远程版本管理。

安装与构建：

```bash
cd ../personal-assistant/personal-ops
npm install
npm run build
npm link
```

CLI 用法：

```bash
pops                          # 交互菜单
pops config                   # 配置服务器连接与工作区
pops blog new                 # 构建并发布 Astro 新站
pops blog old                 # 构建并发布 VuePress 旧站
pops blog all                 # 构建并发布新旧博客
pops blog new --skip-build
pops rotation
pops rotation --skip-build
pops vault
pops nginx
pops versions [project]
```

- 工作区默认取 `personal-assistant` 的上级目录，博客站点位于 `<workspaceRoot>/blog`，`nginx`、`vaultwarden`、`weekly-rotation` 位于 `../personal-assistant/` 对应目录；可在 `pops config` 或环境变量 `PERSONAL_OPS_WORKSPACE` 中覆盖工作区根目录。
- 配置和 SSH 凭证由 `personal-ops` 的本地 `conf` 管理，首次运行会自动迁移原 `blog-ops` 凭证。
- `pops` 未安装时，可在 `../personal-assistant/personal-ops` 执行 `npm install && npm run build && npm link`。

部署工具会把旧版本归档到远程服务器，并记录版本历史。修改部署逻辑时重点检查：

- `src/blog-deploy.ts`
- `src/rotation-deploy.ts`
- `src/vaultwarden-deploy.ts`
- `src/nginx-sync.ts`
- `src/ssh.ts`
- `src/version-manager.ts`
- `src/config.ts`

## 部署与 Nginx

Nginx 配置已迁移至 `../personal-assistant/nginx/nginx.conf`，通过 `pops nginx` 同步。

服务器侧脚本：

```bash
bash build.sh
bash build.sh --with-archive
```

`build.sh` 默认只构建并部署 Astro 新站；传入 `--with-archive` 或 `-a` 时会同时构建 VuePress 旧博客并部署到归档路径。

注意：`build.sh` 和 `personal-ops` 都能部署博客，但实现方式和远程路径约定可能不同。修改部署相关代码前，需要同时检查脚本、运维工具和 Nginx 配置，避免线上路径不一致。

## 验证建议

- 修改 `astro/` 后，至少运行 `npm run build`。
- 修改 `vuepress/` 后，至少运行 `npm run build`。
- 修改 `../personal-assistant/` 下的 `weekly-rotation/`、`vaultwarden/`、`nginx/`、`stock-cli/` 或 `personal-ops/` 时，到对应目录按其 README 验证；部署使用 `pops rotation`、`pops vault`、`pops nginx`。
- 修改 `../personal-assistant/personal-ops/` 后，运行 `npm run build`。
- 修改 Nginx 配置后，部署前应执行 `nginx -t`，`personal-ops` 的同步流程会在远程验证后再 reload。

## DOCX 文档（Word）

处理 `tmp/` 或其它目录下的 `.docx` 时，使用仓库封装工具（依赖 Claude docx skill 的 `scripts/office`）：

```bash
python scripts/docx/docx.py setup
python scripts/docx/docx.py read path/to/file.docx
python scripts/docx/docx.py unpack path/to/file.docx path/to/unpacked/
```

需已安装 **pandoc**（`winget install JohnMacFarlane.Pandoc`）与 Python 包（`setup` 子命令）。详见 `scripts/docx/README.md`。

## 常见任务入口

- 修改中文/英文首页展示、合作方式、动态或案例：优先查看 `astro/src/content/site.ts`、`astro/src/content/site.en.ts` 与 `astro/src/components/`。
- 调整双站构建期文章聚合或知识域分类：查看 `astro/src/lib/archive.ts`。
- 新增观点/思考文章：放在 `astro/src/content/thoughts/`，并补齐 frontmatter。
- 新增或修改体系化技术长文：在 `vuepress/docs/` 下按分类维护，发布后如需在主站更新最新动态与统计，同步重新部署 Astro（`pops blog new` 或 `pops blog all`）。
- 调整旧博客主题、配色或插件：查看 `vuepress/docs/.vuepress/`。
- AI 算力主线 + 成交额 Top200 + 右侧技术筛选：使用 `.cursor/skills/ai-right-side-screen/`；结果持久化在 `data/ai-pool.json`、`data/exclude-codes.txt`。
- 调整 ETF 周线轮动策略或回测：查看 `../personal-assistant/weekly-rotation/src/`（策略参数在 `config.ts`，回测在 `backtest.ts`），部署用 `pops rotation`。
- 部署/调整 Vaultwarden：查看 `../personal-assistant/vaultwarden/`，部署用 `pops nginx` + `pops vault`。
- 调整 A 股尾随止损工具：查看 `../personal-assistant/stock-cli/`，运行 `npm run build` 与 `npm test`。
- 调整部署流程：查看 `build.sh`、`../personal-assistant/personal-ops/` 和 `../personal-assistant/nginx/nginx.conf`。
