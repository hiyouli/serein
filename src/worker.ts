import handler, {
	createScheduledHandler,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

// 边缘缓存保留 24 小时；超过 10 分钟后在后台静默刷新（SWR），绝不阻塞访客
const EDGE_TTL_SECONDS = 86400;
const REVALIDATE_AFTER_MS = 10 * 60 * 1000;

async function fetchAndStore(
	request: Request,
	env: unknown,
	ctx: ExecutionContext,
	cache: Cache,
	cacheKey: Request,
	cacheHeaderValue: "MISS" | "REVALIDATED",
): Promise<Response> {
	const response = await handler.fetch(request, env as never, ctx);
	const cc = response.headers.get("cache-control") || "";

	if (
		request.method === "GET" &&
		response.status === 200 &&
		cc.includes("public") &&
		!response.headers.has("set-cookie")
	) {
		const toCache = new Response(response.body, response);
		toCache.headers.set(
			"Cache-Control",
			`public, max-age=60, s-maxage=${EDGE_TTL_SECONDS}, stale-while-revalidate=604800`,
		);
		toCache.headers.set("X-Cached-At", String(Date.now()));
		toCache.headers.set("X-Edge-Cache", cacheHeaderValue);
		ctx.waitUntil(cache.put(cacheKey, toCache.clone()));
		return toCache;
	}

	return response;
}

export default {
	...handler,
	async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		const cookie = request.headers.get("cookie") || "";
		const isCacheableMethod = request.method === "GET" || request.method === "HEAD";
		const isAdminOrApi = url.pathname.startsWith("/_emdash");
		const hasAdminSession = cookie.includes("emdash");

		if (
			isCacheableMethod &&
			!isAdminOrApi &&
			!hasAdminSession &&
			typeof caches !== "undefined"
		) {
			const cache = (caches as unknown as { default: Cache }).default;
			const cacheKey = new Request(url.toString(), { method: "GET" });
			const cached = await cache.match(cacheKey);

			if (cached) {
				const cachedAt = Number(cached.headers.get("X-Cached-At") || "0");
				const isStale = cachedAt > 0 && Date.now() - cachedAt > REVALIDATE_AFTER_MS;

				if (isStale) {
					const bgRequest = new Request(url.toString(), {
						method: "GET",
						headers: { "User-Agent": request.headers.get("user-agent") || "Serein-SWR" },
					});
					ctx.waitUntil(
						fetchAndStore(bgRequest, env, ctx, cache, cacheKey, "REVALIDATED").catch(() => {}),
					);
				}

				const hit = new Response(request.method === "HEAD" ? null : cached.body, cached);
				hit.headers.set("X-Edge-Cache", isStale ? "STALE" : "HIT");
				return hit;
			}

			return fetchAndStore(request, env, ctx, cache, cacheKey, "MISS");
		}

		return handler.fetch(request, env as never, ctx);
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
