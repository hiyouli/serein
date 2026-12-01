<div align="center">

<a href="https://emdashcms.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/emdash-logo-light.svg" />
    <img src="./docs/images/emdash-logo-dark.svg" alt="EmDash CMS" height="34" />
  </picture>
</a>

# Serein（素序）

**一款为 EmDash CMS + Cloudflare 打造的静谧低饱和风极简个人博客主题**

简体中文 | [English](./README.en.md)

[![EmDash CMS](https://img.shields.io/badge/EmDash-1.5+-566B64?style=flat-square)](https://emdashcms.com)
[![Astro](https://img.shields.io/badge/Astro-7.3+-1E2022?style=flat-square)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20%2B%20D1%20%2B%20R2-F38020?style=flat-square)](https://workers.cloudflare.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-8AA49B?style=flat-square)](./LICENSE)

<br />

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hiyouli/serein)

</div>

---

## 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/images/preview-light-compact.png" alt="晨雾浅色 · 单行杂志索引" width="100%" />
      <sub><strong>晨雾浅色 · 单行杂志索引</strong>（关闭封面图与摘要自动切换）</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/images/preview-dark-cover.png" alt="夜岚深色 · 图文混排列表" width="100%" />
      <sub><strong>夜岚深色 · 图文混排列表</strong>（支持开启封面图与摘要）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/images/preview-article.png" alt="文章详情 · 浮动目录与正文排版" width="100%" />
      <sub><strong>文章详情 · 760px 舒适行宽 + 宽屏静默浮动目录</strong></sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/images/preview-archive.png" alt="年份时间线与标签归档" width="100%" />
      <sub><strong>年份时间线与标签归档</strong></sub>
    </td>
  </tr>
</table>

> 💡 仓库内置了纯静态交互原型 [`preview/index.html`](./preview/index.html)，下载后用浏览器直接打开即可实时体验排版、深浅色切换与各项开关。

---

## 核心特性

- **静谧低饱和视觉体系**：
  - 晨雾浅色 `#F5F5F2` / 夜岚深色 `#141517` + 极克制莫兰迪青灰点缀色 `#566B64`；
  - `940px` 宽阔外框 + `760px` 舒适长文阅读行宽，大气耐看、久读不累。
- **昼夜自动 + 永久手动深浅色**：
  - `<head>` 顶部仅 ~260 字节的同步内联脚本，**零白屏闪烁**；
  - 首次访问按访客本地时间自动切换（默认 `06:00–18:59` 浅色、`19:00–05:59` 深色，时间段可在后台调整）；
  - 手动点击右上角切换后，通过 `localStorage` 永久记住偏好，直到再次点击。
- **全功能模块化，后台自由开关**：
  - 站点名称自动支持**文字 / Logo 图片**双模式；顶部导航居左排列，支持**自动同步分类**或**纯自定义菜单**；
  - 右上角极淡社交图标（GitHub / X / Email）与页脚右下角副标题均读取后台站点设置，留空自动隐藏；
  - 封面图、列表摘要、浮动目录 TOC、顶部阅读进度条、阅读时长、上下篇导航、代码块悬停复制、EmDash 评论区、静默 `/rss.xml` 全部可独立启停。
- **为 Cloudflare 免费版极致优化**：
  - **内置 Worker 边缘 HTML 缓存（`caches.default`）**：在 [`src/worker.ts`](./src/worker.ts) 中原生接入 Cloudflare Cache API，公开页面直接从最近边缘节点秒回（`X-Edge-Cache: HIT`），**0 次 D1 查询、0 毫秒 SSR 渲染**，大幅避免高并发下 D1 跨洋排队并节省免费额度；后台 `/_emdash/*` 与管理员登录态自动绕过缓存，改完即见；
  - **前台零前端框架运行时**：纯 Astro SSR 输出 + 单份轻量原生 CSS；
  - **零外部字体阻塞**：精心调校的本地系统衬线 / 无衬线 / 等宽字体栈，字体加载 0 KB；
  - **彻底移除站内搜索开销** + 开启 D1 `session: "auto", coalesce: true` 并行查询。

---

## 快速开始

### 方式一：全新部署到 Cloudflare（推荐，开箱即用）

全新站点在首次初始化时会自动加载 [`seed/seed.json`](./seed/seed.json)，自动创建 `posts`、`pages`、`theme_settings` 内容类型、默认分类/标签与全部主题开关。

1. **克隆仓库并安装依赖**：
   ```bash
   git clone https://github.com/hiyouli/serein.git
   cd serein
   pnpm install
   ```
2. **填写 Cloudflare D1 与 R2 绑定**：
   编辑 [`wrangler.jsonc`](./wrangler.jsonc)，填入你的 D1 `database_id` 与 R2 `bucket_name`：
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
   - 点击上方 **Deploy to Cloudflare** 按钮一键部署，或推送到 GitHub 后在 Cloudflare Workers 中关联自动构建；
   - 或本地执行：`pnpm deploy`。
4. **初始化后台**：
   访问 `https://你的域名/_emdash/admin` 注册管理员账号即可开始写作。

---

### 方式二：替换已有 EmDash 博客的主题

你的文章、图片和设置都保存在 Cloudflare D1 与 R2 中，**替换前端代码不会丢失任何已有数据**。

1. **保留你原仓库中的以下文件不要覆盖**：
   - `wrangler.jsonc`（或 `wrangler.toml`）
   - `package.json` 与锁文件
   - `src/live.config.ts`
2. **精简 `astro.config.mjs` 并启用边缘缓存（强烈推荐）**：
   - 移除原模板中的 Google Fonts 外链配置，参考本仓库 [`astro.config.mjs`](./astro.config.mjs)；
   - 将 [`src/worker.ts`](./src/worker.ts) 中的 `caches.default` 边缘缓存逻辑合并到你原仓库的 `src/worker.ts`（保留原文件已有的 `export { ... }` 导出项），公开页面响应速度可提升数倍至数十倍。
3. **替换前端主题代码**：
   先删除原仓库 `src/` 下旧主题的 `components/`、`layouts/`、`pages/`、`styles/`、`utils/`，再将本仓库的以下内容复制到 `src/` 中：
   - `src/styles/`、`src/lib/`、`src/components/`、`src/layouts/`、`src/pages/`、`src/theme.config.ts`
4. **推送到 GitHub**，等待 Cloudflare 自动构建完成即可。

---

## 后台配置指南

### 1. 站点基础设置（后台 → 管理员 → 设置）

| 前台显示位置 | 后台设置项 | 说明 |
| :--- | :--- | :--- |
| 顶部左上角站点名 / Logo | `Title` / `Logo` | 上传 Logo 图片自动显示图片；未上传则显示衬线体站点文字 |
| 顶部右侧极淡联系图标 | `Social`（`github` / `x` 或 `twitter` / `email`） | 填写哪项显示哪项，全部留空自动隐藏 |
| 页脚右下角副标题 | `Tagline` | 留空自动隐藏 |
| 每页文章数 | `Posts Per Page` | 默认 15 篇，支持游标分页 |

### 2. 主题功能开关（两种方式任选）

- **方式 A · 修改配置文件**：直接编辑 [`src/theme.config.ts`](./src/theme.config.ts) 中的默认值并推送部署。
- **方式 B · 后台可视化热切换（改完即时生效，无需重新部署）**：
  - 全新站点直接去后台 **内容 → 主题设置 → `default`** 修改并发布即可。
  - 老站点升级而来时，在后台 **管理员 → 内容类型** 新建 Slug 为 **`theme_settings`** 的内容类型，按需添加以下字段，再发布一条 **URL 标识（slug）为 `default`** 的记录：

| 字段 Slug（必须严格一致） | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `String`（必填） | `"默认配置"` | 配置标题 |
| `nav_mode` | `Select` | `auto_categories` | `auto_categories`（自动显示全部分类）或 `menu_only`（按后台主菜单渲染） |
| `show_archive_in_nav` | `Boolean` | `true` | 顶部导航栏末尾是否显示「归档」 |
| `show_excerpt` | `Boolean` | `false` | 列表页是否显示文章摘要 |
| `show_cover_images` | `Boolean` | `true` | 是否显示文章封面图（列表与详情同步控制） |
| `show_toc` | `Boolean` | `true` | 文章页是否显示浮动目录（TOC） |
| `show_reading_progress` | `Boolean` | `true` | 文章页顶部是否显示 2px 阅读进度条 |
| `show_reading_time` | `Boolean` | `true` | 是否显示中英文阅读时长估算 |
| `enable_comments` | `Boolean` | `true` | 是否开启 EmDash 内置评论区 |
| `enable_rss` | `Boolean` | `true` | 是否静默启用 `/rss.xml` 与 `<head>` 自动发现 |
| `show_post_nav` | `Boolean` | `true` | 文章底部是否显示「上一篇 / 下一篇」 |
| `enable_code_copy` | `Boolean` | `true` | 代码块悬停是否显示 `Copy` 复制按钮 |
| `day_start_hour` | `Integer` | `6` | 自动浅色模式开始时间（0–23） |
| `night_start_hour` | `Integer` | `19` | 自动深色模式开始时间（0–23） |

---

## License

[MIT](./LICENSE)
