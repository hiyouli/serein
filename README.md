# Serein（素序）— EmDash 极简个人博客主题

一款为 **EmDash CMS + Cloudflare（Workers + D1 + R2 + CDN）** 打造的「静谧低饱和风」个人博客主题。追求简单、克制、耐看的高级质感，同时为 Cloudflare 免费套餐做了极致的性能瘦身。

> 💡 仓库内置了纯静态交互原型 [`preview/index.html`](./preview/index.html)，下载后直接用浏览器打开即可提前体验整体排版、深浅色模式与所有可开关模块的效果。

---

## 设计与特性

- **静谧低饱和视觉体系**：
  - 晨雾浅色画布 `#F5F5F2` / 夜岚深色画布 `#141517`，搭配克制的莫兰迪青灰点缀色 `#566B64`；
  - `940px` 宽阔页面外框 + `760px` 舒适长文阅读行宽，大气且久读不累。
- **昼夜自动 + 永久手动深浅色**：
  - `<head>` 顶部仅 ~260 字节的同步内联脚本，**零白屏闪烁**；
  - 首次访问按访客本地时间自动切换（默认 `06:00–18:59` 浅色、`19:00–05:59` 深色，可在后台自定义小时）；
  - 手动点击右上角切换后，偏好通过 `localStorage` 永久记住，直到再次点击。
- **全功能模块化，后台自由开关**：
  - 封面图、文章列表摘要、文章目录（TOC）、顶部阅读进度条、阅读时长、上下篇导航、代码块悬停复制按钮、EmDash 评论区、静默 `/rss.xml`、顶部导航模式（自动同步分类 / 纯菜单）均可独立启停；
  - 当文章无封面图且关闭列表摘要时，首页自动切换为利落的**单行杂志索引排版**（左日期、中标题、右分类与时长）。
- **为 Cloudflare 免费版极致优化**：
  - **内置 Worker 边缘 HTML 缓存（`caches.default`）**：在 [`src/worker.ts`](./src/worker.ts) 中原生接入 Cloudflare Cache API，公开页面直接从最近边缘节点返回（`X-Edge-Cache: HIT`），**0 次 D1 查询、0 毫秒 SSR 渲染**，大幅避免高并发下的 D1 跨洋排队并节省免费额度；后台 `/_emdash/*` 与管理员登录态自动绕过缓存，改完即见；
  - **前台零前端框架运行时**：纯 Astro SSR 输出 + 单份轻量原生 CSS；
  - **零外部字体阻塞**：精心调校的本地系统衬线 / 无衬线 / 等宽字体栈，字体加载 0 KB；
  - **彻底移除站内搜索开销**：减少不必要的 D1 全文检索查询；
  - **D1 查询合并 + 缓存提示**：开启 D1 `session: "auto", coalesce: true`、页面 `Promise.all` 并行查询，并全面接入 EmDash `*WithCacheHint()` 与 Cloudflare CDN `s-maxage` / `stale-while-revalidate` 缓存头。

---

## 快速开始

### 方式一：全新部署到 Cloudflare（推荐，开箱即用）

全新站点在首次初始化时会自动加载 [`seed/seed.json`](./seed/seed.json)，自动创建 `posts`、`pages`、`theme_settings` 内容类型、默认分类/标签和全部主题开关。

1. **克隆本仓库并安装依赖**：
   ```bash
   git clone https://github.com/hiyouli/serein.git
   cd serein
   pnpm install
   ```
2. **配置 Cloudflare D1 与 R2**：
   打开 [`wrangler.jsonc`](./wrangler.jsonc)，填入你在 Cloudflare 控制台创建的 D1 `database_id` 与 R2 `bucket_name`：
   ```jsonc
   {
     "d1_databases": [
       {
         "binding": "DB",
         "database_name": "your-db-name",
         "database_id": "你的-D1-database_id"
       }
     ],
     "r2_buckets": [
       {
         "binding": "MEDIA",
         "bucket_name": "your-media-bucket"
       }
     ]
   }
   ```
3. **部署上线**：
   - **GitHub 自动部署**：推送到你自己的 GitHub 仓库后，在 Cloudflare Workers & Pages 中关联仓库即可自动构建部署；
   - **本地命令部署**：
     ```bash
     pnpm deploy
     ```
4. **初始化后台**：
   访问 `https://你的域名/_emdash/admin` 完成管理员注册，即可开始写作与配置主题。

---

### 方式二：替换已有 EmDash 博客的主题

你的文章、图片和设置都保存在 Cloudflare 的 D1 数据库与 R2 存储桶中，**替换主题代码不会丢失任何已有数据**。

1. **保留你原仓库中的以下文件不要覆盖**：
   - `wrangler.jsonc`（或 `wrangler.toml`，保存着你现有的 D1/R2 绑定）
   - `package.json` 与锁文件
   - `src/worker.ts`、`src/live.config.ts`
2. **精简 `astro.config.mjs` 并启用边缘缓存（强烈推荐）**：
   - 移除原模板中的 Google Fonts 外链配置，参考本仓库 [`astro.config.mjs`](./astro.config.mjs)；
   - 将 [`src/worker.ts`](./src/worker.ts) 中的 `caches.default` 边缘缓存逻辑合并到你原仓库的 `src/worker.ts`（注意保留你原文件已有的 `export { ... }` 导出项），可让公开页面速度提升数倍至数十倍。
3. **替换前端主题代码**：
   先删除你原仓库 `src/` 下旧主题的 `components/`、`layouts/`、`pages/`、`styles/`、`utils/`，再将本仓库的以下内容复制到你原仓库的 `src/` 中：
   - `src/styles/`
   - `src/lib/`
   - `src/components/`
   - `src/layouts/`
   - `src/pages/`
   - `src/theme.config.ts`
4. **提交并推送到 GitHub**，等待 Cloudflare 自动构建完成即可。

---

## 后台配置指南

### 1. 站点基础设置（后台 → 管理员 → 设置）

| 前台显示位置 | 后台设置项 | 说明 |
| :--- | :--- | :--- |
| 顶部左上角站点名 / Logo | `Title` / `Logo` | 上传了 Logo 图片自动显示图片；未上传则显示衬线体站点文字 |
| 顶部右侧极淡联系图标 | `Social`（`github` / `x` 或 `twitter` / `email`） | 填写哪项显示哪项，全部留空则自动隐藏（含分割线） |
| 页脚右下角副标题 | `Tagline` | 留空自动隐藏 |
| 每页文章数 | `Posts Per Page` | 默认 15 篇，支持游标分页 |

### 2. 主题功能开关（两种方式任选）

- **方式 A · 改配置文件（最省事，零数据库改动）**：
  直接修改 [`src/theme.config.ts`](./src/theme.config.ts) 中的布尔开关并推送部署即可。
- **方式 B · 后台可视化热切换（改完即时生效，无需重新部署）**：
  - 全新部署的站点已通过 `seed.json` 自动建好，直接去后台 **内容 → 主题设置 → `default`** 修改并发布即可。
  - 老站点升级而来时，在后台 **管理员 → 内容类型** 新建一个 Slug 为 **`theme_settings`** 的内容类型，按需添加以下字段（只加你需要的即可，未添加的字段自动沿用默认值），然后在 **内容 → 主题设置** 中新建一条 **URL 标识（slug）为 `default`** 的记录并**发布**：

| 字段 Slug（必须严格一致） | 字段类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `String`（必填） | `"默认配置"` | 配置标题 |
| `nav_mode` | `Select` | `auto_categories` | 选项：`auto_categories`（自动显示全部分类）或 `menu_only`（仅按后台主菜单渲染） |
| `show_archive_in_nav` | `Boolean` | `true` | 顶部导航栏末尾是否显示「归档」 |
| `show_excerpt` | `Boolean` | `false` | 首页与分类列表是否显示文章摘要 |
| `show_cover_images` | `Boolean` | `true` | 是否显示文章封面图（列表与详情同步控制） |
| `show_toc` | `Boolean` | `true` | 文章详情页是否显示浮动目录（TOC） |
| `show_reading_progress` | `Boolean` | `true` | 文章详情页顶部是否显示 2px 阅读进度条 |
| `show_reading_time` | `Boolean` | `true` | 是否显示中英文阅读时长估算 |
| `enable_comments` | `Boolean` | `true` | 是否开启 EmDash 内置评论区 |
| `enable_rss` | `Boolean` | `true` | 是否静默启用 `/rss.xml` 与 `<head>` 自动发现声明 |
| `show_post_nav` | `Boolean` | `true` | 文章底部是否显示「上一篇 / 下一篇」导航 |
| `enable_code_copy` | `Boolean` | `true` | 代码块悬停是否显示 `Copy` 复制按钮 |
| `day_start_hour` | `Integer` | `6` | 自动浅色模式开始时间（0–23） |
| `night_start_hour` | `Integer` | `19` | 自动深色模式开始时间（0–23） |

---

## 目录结构

```text
serein/
├── astro.config.mjs            # Astro + EmDash + Cloudflare D1/R2 配置
├── wrangler.jsonc              # Cloudflare Workers 绑定与定时任务配置
├── seed/
│   └── seed.json               # 全新建站初始化 Schema（含 theme_settings）与示例文章
├── preview/
│   └── index.html              # 独立静态交互原型（浏览器直接打开预览）
└── src/
    ├── theme.config.ts         # 主题默认开关（后台未配置时的安全兜底）
    ├── lib/
    │   ├── theme.ts            # 读取后台 theme_settings 并兼容 D1 布尔值
    │   ├── content.ts          # 日期格式化、中英文阅读时长、TOC 提取、XML 转义
    │   └── cache.ts            # Cloudflare CDN 边缘缓存头助手
    ├── styles/
    │   └── global.css          # 极简原生 CSS（零外部字体、零框架运行时）
    ├── components/
    │   ├── Header.astro        # 居左站点名 + 导航栏，右侧社交图标 + 深浅色切换
    │   ├── Footer.astro        # 左侧版权 + 右下角副标题
    │   ├── PostList.astro      # 自适应文章列表（图文 / 摘要 / 单行杂志索引）
    │   └── ArticleEnhancements.astro # 按需加载：阅读进度条、TOC 高亮、代码复制
    ├── layouts/
    │   └── Base.astro          # 主布局（零闪烁昼夜切换脚本、EmDash SEO/插件挂载点）
    └── pages/
        ├── index.astro         # 首页（支持游标分页）
        ├── archive.astro       # 年份时间线归档 + 标签云
        ├── rss.xml.ts          # 静默 RSS 2.0 订阅源
        ├── 404.astro           # 极简 404 页
        ├── posts/
        │   ├── index.astro     # 301 重定向至首页（兼容旧菜单链接）
        │   └── [slug].astro    # 文章详情页
        ├── category/[slug].astro
        ├── tag/[slug].astro
        └── pages/[slug].astro  # 独立单页模板（关于 / 友链等）
```

---

## License

[MIT](./LICENSE)
