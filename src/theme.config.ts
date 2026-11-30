/**
 * Serein（素序）主题默认配置
 *
 * 优先级：EmDash 后台「主题设置 (theme_settings / default)」 > 本文件默认值
 * 如果你将主题直接覆盖到已有 EmDash 实例且暂未建立 theme_settings 集合，
 * 可直接修改此处开关作为默认配置。
 */
export interface SereinThemeConfig {
	/** 顶部导航模式：auto_categories（自动同步后台分类 + 可选附加菜单） | menu_only（完全按后台 primary 菜单渲染） */
	navMode: "auto_categories" | "menu_only";
	/** 顶部导航是否显示「归档」入口（仅在 auto_categories 模式下生效） */
	showArchiveInNav: boolean;
	/** 文章列表是否显示内容摘要（默认关闭，保持极简） */
	showExcerpt: boolean;
	/** 是否显示文章封面图（列表与详情页同步控制） */
	showCoverImages: boolean;
	/** 文章详情页是否显示目录 TOC */
	showToc: boolean;
	/** 文章详情页顶部是否显示 2px 阅读进度条 */
	showReadingProgress: boolean;
	/** 是否显示文章阅读时长估算 */
	showReadingTime: boolean;
	/** 是否开启 EmDash 内置评论区 */
	enableComments: boolean;
	/** 是否静默启用 /rss.xml 订阅源与 <head> 自动发现声明 */
	enableRss: boolean;
	/** 文章底部是否显示「上一篇 / 下一篇」极简导航 */
	showPostNav: boolean;
	/** 代码块悬停是否显示「复制」按钮 */
	enableCodeCopy: boolean;
	/** 自动浅色模式开始时间（24 小时制，默认 6 点） */
	dayStartHour: number;
	/** 自动深色模式开始时间（24 小时制，默认 19 点） */
	nightStartHour: number;
}

export const defaultThemeConfig: SereinThemeConfig = {
	navMode: "auto_categories",
	showArchiveInNav: true,
	showExcerpt: false,
	showCoverImages: true,
	showToc: true,
	showReadingProgress: true,
	showReadingTime: true,
	enableComments: true,
	enableRss: true,
	showPostNav: true,
	enableCodeCopy: true,
	dayStartHour: 6,
	nightStartHour: 19,
};
