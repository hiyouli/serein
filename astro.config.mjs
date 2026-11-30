import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		// React 仅用于 EmDash 后台管理界面，前台页面零 React 运行时开销
		react(),
		emdash({
			database: d1({
				binding: "DB",
				session: "auto",
				coalesce: true,
			}),
			storage: r2({
				binding: "MEDIA",
			}),
		}),
	],
	devToolbar: { enabled: false },
});
