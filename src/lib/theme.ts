import { getEmDashEntry } from "emdash";
import {
	defaultThemeConfig,
	type SereinThemeConfig,
} from "../theme.config";

export interface ThemeConfigResult {
	config: SereinThemeConfig;
	cacheHint?: Parameters<NonNullable<App.Locals["emdash"]> extends never ? never : (hint: unknown) => void>[0];
}

/**
 * 从 EmDash 后台「theme_settings」集合读取 slug 为 "default" 的主题配置。
 * 若后台尚未创建该集合或记录，自动静默回退到 src/theme.config.ts 默认值，确保站点永不报错。
 */
export async function getThemeConfig(): Promise<{
	config: SereinThemeConfig;
	cacheHint?: unknown;
}> {
	try {
		const { entry, cacheHint } = await getEmDashEntry("theme_settings", "default");
		if (!entry) {
			return { config: defaultThemeConfig, cacheHint };
		}

		const d = entry.data;
		const config: SereinThemeConfig = {
			navMode:
				d.nav_mode === "menu_only" ? "menu_only" : defaultThemeConfig.navMode,
			showArchiveInNav:
				typeof d.show_archive_in_nav === "boolean"
					? d.show_archive_in_nav
					: defaultThemeConfig.showArchiveInNav,
			showExcerpt:
				typeof d.show_excerpt === "boolean"
					? d.show_excerpt
					: defaultThemeConfig.showExcerpt,
			showCoverImages:
				typeof d.show_cover_images === "boolean"
					? d.show_cover_images
					: defaultThemeConfig.showCoverImages,
			showToc:
				typeof d.show_toc === "boolean" ? d.show_toc : defaultThemeConfig.showToc,
			showReadingProgress:
				typeof d.show_reading_progress === "boolean"
					? d.show_reading_progress
					: defaultThemeConfig.showReadingProgress,
			showReadingTime:
				typeof d.show_reading_time === "boolean"
					? d.show_reading_time
					: defaultThemeConfig.showReadingTime,
			enableComments:
				typeof d.enable_comments === "boolean"
					? d.enable_comments
					: defaultThemeConfig.enableComments,
			enableRss:
				typeof d.enable_rss === "boolean"
					? d.enable_rss
					: defaultThemeConfig.enableRss,
			showPostNav:
				typeof d.show_post_nav === "boolean"
					? d.show_post_nav
					: defaultThemeConfig.showPostNav,
			enableCodeCopy:
				typeof d.enable_code_copy === "boolean"
					? d.enable_code_copy
					: defaultThemeConfig.enableCodeCopy,
			dayStartHour:
				typeof d.day_start_hour === "number" &&
				d.day_start_hour >= 0 &&
				d.day_start_hour <= 23
					? d.day_start_hour
					: defaultThemeConfig.dayStartHour,
			nightStartHour:
				typeof d.night_start_hour === "number" &&
				d.night_start_hour >= 0 &&
				d.night_start_hour <= 23
					? d.night_start_hour
					: defaultThemeConfig.nightStartHour,
		};

		return { config, cacheHint };
	} catch {
		return { config: defaultThemeConfig };
	}
}
