import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";
import { defaultLocale, type Locale } from "@/i18n/config";

const blogsBaseDirectory = path.join(process.cwd(), "src/content/blogs");

function getLocaleBlogsDir(locale: Locale): string {
	const localizedDir = path.join(blogsBaseDirectory, locale);
	if (fs.existsSync(localizedDir)) {
		return localizedDir;
	}
	return path.join(blogsBaseDirectory, defaultLocale);
}

export interface BlogPost {
	slug: string;
	title: string;
	excerpt: string;
	date: string;
	author: string;
	readTime: string;
	category: string;
	content: string;
	keywords?: string[];
	image?: string;
	lastModified?: string;
}

export const getAllBlogSlugs = cache(
	(locale: Locale = defaultLocale): string[] => {
		const dir = getLocaleBlogsDir(locale);
		if (!fs.existsSync(dir)) return [];
		const fileNames = fs.readdirSync(dir);
		return fileNames
			.filter((fileName) => fileName.endsWith(".mdx"))
			.map((fileName) => fileName.replace(/\.mdx$/, ""));
	}
);

export const getBlogBySlug = cache(
	(slug: string, locale: Locale = defaultLocale): BlogPost | null => {
		try {
			const dir = getLocaleBlogsDir(locale);
			let fullPath = path.join(dir, `${slug}.mdx`);
			if (!fs.existsSync(fullPath)) {
				fullPath = path.join(blogsBaseDirectory, defaultLocale, `${slug}.mdx`);
			}
			const fileContents = fs.readFileSync(fullPath, "utf8");
			const { data, content } = matter(fileContents);

			return {
				slug,
				title: data.title || "Untitled",
				excerpt: data.excerpt || "",
				date: data.date || "",
				author: data.author || "Tim LLMForAutism",
				readTime: data.readTime || (locale === "id" ? "5 menit" : "5 min"),
				category: data.category || (locale === "id" ? "Artikel" : "Article"),
				content,
				keywords: data.keywords || [],
				image: data.image || undefined,
				lastModified: data.lastModified || data.date || "",
			};
		} catch (error) {
			console.error("Failed to load blog:", error);
			return null;
		}
	}
);

export const getAllBlogPosts = cache(
	(locale: Locale = defaultLocale): BlogPost[] => {
		const slugs = getAllBlogSlugs(locale);
		const posts = slugs
			.map((slug) => getBlogBySlug(slug, locale))
			.filter((post): post is BlogPost => post !== null)
			.sort((a, b) => {
				return new Date(b.date).getTime() - new Date(a.date).getTime();
			});

		return posts;
	}
);
