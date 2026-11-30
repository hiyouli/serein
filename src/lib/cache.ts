import type { AstroGlobal } from "astro";

/**
 * 为公开页面设置 Cloudflare CDN 友好的边缘缓存响应头。
 * 预览态或携带管理员 Cookie 时跳过 CDN 缓存，保证后台实时可见。
 */
export function setPublicCacheHeaders(
	Astro: AstroGlobal,
	options: { maxAge?: number; sMaxAge?: number; swr?: number; isPreview?: boolean } = {},
) {
	const { maxAge = 60, sMaxAge = 300, swr = 86400, isPreview = false } = options;
	const cookie = Astro.request.headers.get("cookie") || "";
	const hasAdminSession = cookie.includes("emdash");

	if (isPreview || hasAdminSession) {
		Astro.response.headers.set("Cache-Control", "private, no-store");
		return;
	}

	Astro.response.headers.set(
		"Cache-Control",
		`public, max-age=${maxAge}, s-maxage=${sMaxAge}, stale-while-revalidate=${swr}`,
	);
}
