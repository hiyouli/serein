import handler, {
	createScheduledHandler,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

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
				const hit = new Response(request.method === "HEAD" ? null : cached.body, cached);
				hit.headers.set("X-Edge-Cache", "HIT");
				return hit;
			}

			const response = await handler.fetch(request, env as never, ctx);
			const cc = response.headers.get("cache-control") || "";
			if (
				request.method === "GET" &&
				response.status === 200 &&
				cc.includes("public") &&
				!response.headers.has("set-cookie")
			) {
				const toCache = new Response(response.body, response);
				toCache.headers.set("X-Edge-Cache", "MISS");
				ctx.waitUntil(cache.put(cacheKey, toCache.clone()));
				return toCache;
			}
			return response;
		}

		return handler.fetch(request, env as never, ctx);
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
