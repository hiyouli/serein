import type { APIRoute } from "astro";
import { getEmDashCollection, getSiteSettings } from "emdash";
import { getThemeConfig } from "../lib/theme";
import { escapeXml } from "../lib/content";

export const GET: APIRoute = async ({ url }) => {
	const { config: theme } = await getThemeConfig();
	if (!theme.enableRss) {
		return new Response("Not Found", { status: 404 });
	}

	const [settings, postsRes] = await Promise.all([
		getSiteSettings(),
		getEmDashCollection("posts", {
			status: "published",
			orderBy: { published_at: "desc" },
			limit: 30,
		}),
	]);

	const siteUrl = url.origin;
	const siteTitle = settings.title || "Serein";
	const siteDesc = settings.tagline || "";

	const items = postsRes.entries
		.filter((p) => p.data.publishedAt || p.data.createdAt)
		.map((post) => {
			const postUrl = `${siteUrl}/posts/${post.id}`;
			const pubDate = (post.data.publishedAt ?? post.data.createdAt).toUTCString();
			return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.data.excerpt || "")}</description>
    </item>`;
		})
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(siteDesc)}</description>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8",
			"Cache-Control": "public, max-age=600, s-maxage=3600, stale-while-revalidate=86400",
		},
	});
};
