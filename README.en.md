<div align="center">

<a href="https://emdashcms.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/emdash-logo-light.svg" />
    <img src="./docs/images/emdash-logo-dark.svg" alt="EmDash CMS" height="34" />
  </picture>
</a>

# Serein

**A quiet, low-saturation minimalist blog theme for EmDash CMS on Cloudflare**

[简体中文](./README.md) | English

[![EmDash CMS](https://img.shields.io/badge/EmDash-1.5+-566B64?style=flat-square)](https://emdashcms.com)
[![Astro](https://img.shields.io/badge/Astro-7.3+-1E2022?style=flat-square)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20%2B%20D1%20%2B%20R2-F38020?style=flat-square)](https://workers.cloudflare.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-8AA49B?style=flat-square)](./LICENSE)

<br />

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/hiyouli/serein)

</div>

---

## Screenshots

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/images/preview-light-compact.png" alt="Light Mode · Compact Editorial Index" width="100%" />
      <sub><strong>Light Mode · Compact Editorial Index</strong> (auto-enabled when covers &amp; excerpts are off)</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/images/preview-dark-cover.png" alt="Dark Mode · Cover Image List" width="100%" />
      <sub><strong>Dark Mode · Cover Image List</strong> (optional cover images &amp; excerpts)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/images/preview-article.png" alt="Article Detail · Floating Margin TOC" width="100%" />
      <sub><strong>Article Detail · 760px Reading Column + Floating Margin TOC</strong></sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/images/preview-archive.png" alt="Year Timeline & Tag Archive" width="100%" />
      <sub><strong>Year Timeline &amp; Tag Archive</strong></sub>
    </td>
  </tr>
</table>

> 💡 A standalone interactive static prototype is included at [`preview/index.html`](./preview/index.html) — open it directly in any browser to test layouts, light/dark modes, and feature toggles.

---

## Highlights

- **Quiet, Low-Saturation Aesthetic**:
  - Soft mineral light canvas (`#F5F5F2`) and obsidian dark canvas (`#141517`) paired with a restrained sage-slate accent (`#566B64`);
  - Dual-width layout: generous `940px` shell with a focused `760px` reading measure for effortless long-form reading.
- **Time-Aware Auto Dark Mode + Persistent Manual Toggle**:
  - ~260-byte synchronous inline `<head>` script prevents any flash of wrong theme;
  - Defaults automatically to Light (`06:00–18:59`) or Dark (`19:00–05:59`) based on the visitor's local clock (hours configurable in admin);
  - Clicking the header toggle permanently remembers the visitor's choice in `localStorage` until clicked again.
- **Modular & Admin-Controlled**:
  - Brand header automatically switches between serif **site title** and uploaded **logo image**;
  - Left-aligned navigation supports **auto-synced categories** or **custom primary menu**;
  - Subtle header social icons (GitHub / X / Email) and footer tagline pull from EmDash Site Settings and hide automatically when empty;
  - Independently toggle cover images, list excerpts, floating TOC, top reading progress hairline, reading time, prev/next post navigation, code-block copy button, built-in EmDash comments, and silent `/rss.xml` autodiscovery.
- **Engineered for Cloudflare Free Tier Speed**:
  - **Built-in Cloudflare Workers Edge Cache (`caches.default`)**: [`src/worker.ts`](./src/worker.ts) caches public 200 HTML responses right at the nearest Cloudflare PoP (`X-Edge-Cache: HIT`) — **0 D1 queries, 0ms SSR** on cache hits, eliminating D1 concurrency bottlenecks while automatically bypassing cache for `/_emdash/*` and logged-in admins;
  - **Zero Client JS Framework Runtime**: pure Astro SSR HTML + one lean native CSS stylesheet;
  - **Zero External Web Font Blocking**: carefully tuned native system serif/sans/mono font stacks (0 KB font downloads);
  - **D1 Query Coalescing & Parallel Queries**: `session: "auto", coalesce: true` + `Promise.all` + EmDash `*WithCacheHint()`.

---

## Quick Start

### Option 1: Fresh Deployment to Cloudflare (Recommended)

New sites automatically apply [`seed/seed.json`](./seed/seed.json) on first initialization, creating `posts`, `pages`, `theme_settings`, starter categories/tags, and all theme toggles out of the box.

1. **Clone and install dependencies**:
   ```bash
   git clone https://github.com/hiyouli/serein.git
   cd serein
   pnpm install
   ```
2. **Configure Cloudflare D1 & R2 bindings** in [`wrangler.jsonc`](./wrangler.jsonc):
   ```jsonc
   {
     "d1_databases": [
       {
         "binding": "DB",
         "database_name": "your-db-name",
         "database_id": "your-d1-database-id"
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
3. **Deploy**:
   - Click the **Deploy to Cloudflare** button above, connect your fork in Cloudflare Workers, or run `pnpm deploy` locally.
4. **Complete Setup**:
   Visit `https://your-domain.com/_emdash/admin` to create your admin account.

---

### Option 2: Switch an Existing EmDash Blog to Serein

All your posts, media, and settings live safely in Cloudflare D1 & R2 — replacing the frontend theme code will not affect existing data.

1. **Keep your existing config files**:
   - `wrangler.jsonc` (or `wrangler.toml`)
   - `package.json` & lockfile
   - `src/live.config.ts`
2. **Optimize `astro.config.mjs` & `src/worker.ts` (Recommended)**:
   - Remove external Google Fonts from `astro.config.mjs` (see [`astro.config.mjs`](./astro.config.mjs));
   - Merge the `caches.default` edge-caching wrapper from [`src/worker.ts`](./src/worker.ts) into your `src/worker.ts` (preserving any existing `export { ... }` bindings) for near-static global TTFB.
3. **Replace frontend theme files**:
   Remove old `components/`, `layouts/`, `pages/`, `styles/`, `utils/` from `src/`, then copy `src/styles/`, `src/lib/`, `src/components/`, `src/layouts/`, `src/pages/`, and `src/theme.config.ts` from this repository.
4. **Push to GitHub** and let Cloudflare automatically build and deploy.

---

## Configuration

### 1. Site Settings (`Admin → Settings`)

| Location | EmDash Setting | Behavior |
| :--- | :--- | :--- |
| Top-left Brand | `Title` / `Logo` | Renders Logo image if uploaded; falls back to serif Title |
| Top-right Social Icons | `Social` (`github` / `x` or `twitter` / `email`) | Renders only populated links; hides cleanly if empty |
| Footer Right | `Tagline` | Quiet muted tagline; hides if empty |
| Pagination | `Posts Per Page` | Default `15`, cursor-based pagination |

### 2. Theme Feature Toggles

- **Code-based (Zero DB changes)**: Edit defaults directly in [`src/theme.config.ts`](./src/theme.config.ts) and redeploy.
- **Admin Hot-Toggling (Instant, no redeploy)**:
  - On fresh installs, edit **Content → Theme Settings → `default`** and publish.
  - On upgraded sites, create a Content Type with slug **`theme_settings`** under **Admin → Content Types**, add whichever fields below you want to control, and publish one entry with slug **`default`**:

| Field Slug | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `String` (required) | `"Default"` | Entry label |
| `nav_mode` | `Select` | `auto_categories` | `auto_categories` (sync categories to navbar) or `menu_only` (render primary menu only) |
| `show_archive_in_nav` | `Boolean` | `true` | Show Archive link in the top navigation bar |
| `show_excerpt` | `Boolean` | `false` | Show post excerpts in list views |
| `show_cover_images` | `Boolean` | `true` | Show featured cover images on list & article pages |
| `show_toc` | `Boolean` | `true` | Show floating Table of Contents on article pages |
| `show_reading_progress` | `Boolean` | `true` | Show 2px top reading progress hairline on article pages |
| `show_reading_time` | `Boolean` | `true` | Show CJK + English reading time estimate |
| `enable_comments` | `Boolean` | `true` | Enable built-in EmDash comments |
| `enable_rss` | `Boolean` | `true` | Enable silent `/rss.xml` feed & `<head>` autodiscovery |
| `show_post_nav` | `Boolean` | `true` | Show Previous / Next post navigation at article bottom |
| `enable_code_copy` | `Boolean` | `true` | Show hover `Copy` button on code blocks |
| `day_start_hour` | `Integer` | `6` | Local hour (`0–23`) to start auto Light mode |
| `night_start_hour` | `Integer` | `19` | Local hour (`0–23`) to start auto Dark mode |

---

## License

[MIT](./LICENSE)
