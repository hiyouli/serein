# Serein（素序）— EmDash 极简个人博客主题

专为 **EmDash CMS + Cloudflare（Workers + D1 + R2 + CDN）** 打造的「静谧低饱和风」极简个人博客主题。

## 特性概览

- **静谧低饱和视觉体系**：矿石灰白画布 `#F5F5F2` / 夜岚炭黑 `#141517` + 克制莫兰迪青灰点缀 `#566B64`；`940px` 宽阔外框 + `760px` 舒适正文阅读行宽。
- **昼夜自动 + 永久手动深浅色**：`<head>` 顶部 ~260 字节零闪烁内联脚本，默认按访客本地时间自动切换（白天浅色 / 晚上深色），手动点击后通过 `localStorage` 永久记住。
- **后台驱动、前台零干扰**：
  - 站点名支持文字（`title`）或 Logo 图片（`logo`）自动切换；
  - 顶部导航居左排列，支持自动同步后台分类（+ 可选归档/自定义单页）或完全自定义后台菜单；
  - 导航栏右侧读取后台 `social`（GitHub / X / Email），留空自动隐藏；
  - 页脚右下角读取后台副标题（`tagline`），留空自动隐藏；
  - 全部功能开关由 EmDash 后台「主题设置 (`theme_settings` / `default`)」控制，前台不向访客暴露配置按钮。
- **Cloudflare 免费版极致性能**：
  - 前台零前端框架运行时、零 Google Fonts 外链阻塞（精心调校的本地系统字体栈）、彻底移除站内搜索开销；
  - 开启 D1 `session: "auto", coalesce: true` + 页面级 `Promise.all` 并行查询；
  - 全面接入 EmDash `*WithCacheHint()` + Cloudflare CDN `s-maxage` / `stale-while-revalidate` 边缘缓存。

---

## 使用方式

### 方式 A：替换你现有 Cloudflare EmDash 项目的主题（推荐）

保留你原有项目中的 `wrangler.jsonc`（包含已绑定的 D1 / R2 ID），然后将本项目以下目录与文件复制到你的仓库中：

1. `src/styles/`
2. `src/lib/`
3. `src/components/`
4. `src/layouts/`
5. `src/pages/`
6. `src/theme.config.ts`
7. `emdash-env.d.ts`（或启动开发服务器后自动重新生成）

> **关于后台开关（已有数据库）**：
> - 如果你不想改动数据库，直接修改 `src/theme.config.ts` 里的布尔开关并重新部署即可生效（项目会自动安全兜底）。
> - 如果希望在 `/_emdash/admin` 后台随时可视化切换功能且无需重新部署，在后台新建一个 slug 为 `theme_settings` 的 Collection（字段参考 `seed/seed.json`），并发布一条 slug 为 `default` 的记录即可！

### 方式 B：作为全新站点部署到 Cloudflare

1. 安装依赖：
   ```bash
   pnpm install
   ```
2. 在 `wrangler.jsonc` 中填入你在 Cloudflare 创建的 D1 `database_id` 与 R2 `bucket_name`。
3. 本地预览或直接部署：
   ```bash
   pnpm dev       # 本地开发，后台位于 http://localhost:4321/_emdash/admin
   pnpm deploy    # 构建并部署到 Cloudflare Workers
   ```

---

## EmDash 后台映射速查

| 前台位置 | 对应 EmDash 后台设置 |
| :--- | :--- |
| 顶部左上角站点名 / Logo | 站点设置 → `title`（文字）或 `logo`（上传图片即自动切为图片） |
| 顶部左侧导航栏 | 分类（`category`）+ 菜单（`primary`），可在主题设置中切换模式 |
| 顶部右侧极淡联系图标 | 站点设置 → `social`（`github` / `x` 或 `twitter` / `email`，留空即隐藏） |
| 页脚右下角副标题 | 站点设置 → `tagline`（留空即隐藏） |
| 封面图 / 列表摘要 / TOC / 进度条 / 评论 / 上下篇 / 代码复制 / 静默 RSS / 昼夜时间段 | 后台内容类型「主题设置 (`theme_settings`)」→ `default` 记录（或 `src/theme.config.ts`） |
