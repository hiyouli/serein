import { getEmDashEntry } from "emdash";
import {
	defaultThemeConfig,
	type SereinThemeConfig,
} from "../theme.config";

type RawThemeSettings = Record<string, unknown>;

/**
 * 兼容 EmDash / SQLite / D1 中 boolean 字段的多种返回形态：
 * - 字段未在后台创建（key 不存在）→ 使用代码默认值
 * - 字段已创建但未勾选（false / 0 / "0" / "false" / null / undefined）→ 返回 false
 * - 字段已勾选（true / 1 / "1" / "true"）→ 返回 true
 */
function readBool(data: RawThemeSettings, key: string, fallback: boolean): boolean {
	if (!(key in data)) return fallback;
	const v = data[key];
	if (v === true || v === 1 || v === "1" || v === "true") return true;
	if (v === false || v === 0 || v === "0" || v === "false" || v === null || v === undefined) {
		return false;
	}
	return fallback;
}

function readHour(data: RawThemeSettings, key: string, fallback: number): number {
	if (!(key in data)) return fallback;
	const n = Number(data[key]);
	return Number.isInteger(n) && n >= 0 && n <= 23 ? n : fallback;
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
		const res = await getEmDashEntry("theme_settings" as never, "default");
		const entry = res.entry as { data?: RawThemeSettings } | null | undefined;
		if (!entry?.data) {
			return { config: defaultThemeConfig, cacheHint: res.cacheHint };
		}

		const d = entry.data;
		const navModeRaw = typeof d.nav_mode === "string" ? d.nav_mode.trim().toLowerCase() : "";

		const config: SereinThemeConfig = {
			navMode:
				navModeRaw === "menu_only"
					? "menu_only"
					: navModeRaw === "auto_categories"
						? "auto_categories"
						: defaultThemeConfig.navMode,
			showArchiveInNav: readBool(d, "show_archive_in_nav", defaultThemeConfig.showArchiveInNav),
			showExcerpt: readBool(d, "show_excerpt", defaultThemeConfig.showExcerpt),
			showCoverImages: readBool(d, "show_cover_images", defaultThemeConfig.showCoverImages),
			showToc: readBool(d, "show_toc", defaultThemeConfig.showToc),
			showReadingProgress: readBool(d, "show_reading_progress", defaultThemeConfig.showReadingProgress),
			showReadingTime: readBool(d, "show_reading_time", defaultThemeConfig.showReadingTime),
			enableComments: readBool(d, "enable_comments", defaultThemeConfig.enableComments),
			enableRss: readBool(d, "enable_rss", defaultThemeConfig.enableRss),
			showPostNav: readBool(d, "show_post_nav", defaultThemeConfig.showPostNav),
			enableCodeCopy: readBool(d, "enable_code_copy", defaultThemeConfig.enableCodeCopy),
			dayStartHour: readHour(d, "day_start_hour", defaultThemeConfig.dayStartHour),
			nightStartHour: readHour(d, "night_start_hour", defaultThemeConfig.nightStartHour),
		};

		return { config, cacheHint: res.cacheHint };
	} catch {
		return { config: defaultThemeConfig };
	}
}
