import type { AstroGlobal } from "astro";

/**
 * 为公开页面设置 Cloudflare CDN 友好的边缘缓存响应头。
 * 边缘缓存保留 24 小时，配合 src/worker.ts 实现 10 分钟后台无感 SWR 刷新；
 * 预览态或携带管理员 Cookie 时自动跳过缓存，保证后台修改实时可见。
 */
export function setPublicCacheHeaders(
	Astro: AstroGlobal,
	options: { maxAge?: number; sMaxAge?: number; swr?: number; isPreview?: boolean } = {},
) {
	const { maxAge = 60, sMaxAge = 86400, swr = 604800, isPreview = false } = options;
	const cookie = Astro.request.headers.get("cookie") || "";
	const hasAdminSession = cookie.includes("emdash");

	if (isPreview || hasAdminSession) {
		Astro.response.headers.set("Cache-Control", "private, no-store");
		return;
	}

	const edgeTtl = Math.max(sMaxAge, 86400);
	Astro.response.headers.set(
		"Cache-Control",
		`public, max-age=${maxAge}, s-maxage=${edgeTtl}, stale-while-revalidate=${swr}`,
	);
}
