/// <reference types="emdash/locals" />

import type {
	BylineSummary,
	ContentBylineCredit,
	PortableTextBlock,
	TaxonomyTerm,
} from "emdash";

export interface ImageField {
	id: string;
	src?: string;
	alt?: string;
	width?: number;
	height?: number;
}

export interface Post {
	id: string;
	slug: string | null;
	status: string;
	title: string;
	featured_image?: ImageField;
	content?: PortableTextBlock[];
	excerpt?: string;
	createdAt: Date;
	updatedAt: Date;
	publishedAt: Date | null;
	byline?: BylineSummary | null;
	bylines?: ContentBylineCredit[];
	terms?: Record<string, TaxonomyTerm[]>;
}

export interface Page {
	id: string;
	slug: string | null;
	status: string;
	title: string;
	content?: PortableTextBlock[];
	createdAt: Date;
	updatedAt: Date;
	publishedAt: Date | null;
	byline?: BylineSummary | null;
	bylines?: ContentBylineCredit[];
}

export interface ThemeSettingsEntry {
	id: string;
	slug: string | null;
	status: string;
	title: string;
	nav_mode?: "auto_categories" | "menu_only";
	show_archive_in_nav?: boolean;
	show_excerpt?: boolean;
	show_cover_images?: boolean;
	show_toc?: boolean;
	show_reading_progress?: boolean;
	show_reading_time?: boolean;
	enable_comments?: boolean;
	enable_rss?: boolean;
	show_post_nav?: boolean;
	enable_code_copy?: boolean;
	day_start_hour?: number;
	night_start_hour?: number;
	createdAt: Date;
	updatedAt: Date;
	publishedAt: Date | null;
}

declare module "emdash" {
	interface EmDashCollections {
		posts: Post;
		pages: Page;
		theme_settings: ThemeSettingsEntry;
	}
}
