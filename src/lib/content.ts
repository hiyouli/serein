import type { PortableTextBlock } from "emdash";

export interface TocItem {
	id: string;
	text: string;
	level: 2 | 3;
}

/** 格式化完整日期 YYYY-MM-DD */
export function formatDate(date: Date | string | null | undefined): string {
	if (!date) return "";
	const d = date instanceof Date ? date : new Date(date);
	if (Number.isNaN(d.getTime())) return "";
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${y}-${m}-${day}`;
}

/** 格式化归档月日 MM-DD */
export function formatMonthDay(date: Date | string | null | undefined): string {
	const full = formatDate(date);
	return full ? full.slice(5) : "";
}

/** 从 Portable Text 提取纯文本 */
export function extractPlainText(blocks: PortableTextBlock[] | undefined): string {
	if (!Array.isArray(blocks)) return "";
	const parts: string[] = [];
	for (const block of blocks) {
		if (block && typeof block === "object" && "children" in block && Array.isArray(block.children)) {
			for (const child of block.children) {
				if (child && typeof child === "object" && "text" in child && typeof child.text === "string") {
					parts.push(child.text);
				}
			}
			parts.push(" ");
		}
	}
	return parts.join("");
}

/** 估算阅读时长（兼容中英文混排） */
export function estimateReadingTime(blocks: PortableTextBlock[] | undefined): string {
	const text = extractPlainText(blocks).trim();
	if (!text) return "1 分钟阅读";

	const cjkMatches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
	const cjkCount = cjkMatches ? cjkMatches.length : 0;

	const withoutCjk = text.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ");
	const latinWords = withoutCjk.split(/\s+/).filter(Boolean).length;

	const minutes = Math.max(1, Math.round(cjkCount / 320 + latinWords / 220));
	return `${minutes} 分钟阅读`;
}

/** 从 Portable Text 提取 h2 / h3 标题生成目录（TOC） */
export function extractToc(blocks: PortableTextBlock[] | undefined): TocItem[] {
	if (!Array.isArray(blocks)) return [];
	const items: TocItem[] = [];
	let index = 0;

	for (const block of blocks) {
		if (
			block &&
			typeof block === "object" &&
			"_type" in block &&
			block._type === "block" &&
			"style" in block &&
			(block.style === "h2" || block.style === "h3") &&
			"children" in block &&
			Array.isArray(block.children)
		) {
			const text = block.children
				.map((c: unknown) =>
					c && typeof c === "object" && "text" in c && typeof (c as { text: unknown }).text === "string"
						? (c as { text: string }).text
						: "",
				)
				.join("")
				.trim();

			if (!text) continue;
			index += 1;
			items.push({
				id: `heading-${index}`,
				text,
				level: block.style === "h2" ? 2 : 3,
			});
		}
	}

	return items;
}

/** 转义 XML 特殊字符（用于 RSS） */
export function escapeXml(s: string): string {
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}
