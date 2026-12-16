import { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blogs";
import { locales } from "@/i18n/config";
import {
	getLanguageAlternates,
	getLocalizedCanonicalUrl,
} from "@/lib/seo-config";

export const dynamic = "force-static";

const staticRoutes = [
	{ path: "/", changeFrequency: "weekly" as const, priority: 1.0 },
	{ path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
	{ path: "/projects", changeFrequency: "monthly" as const, priority: 0.85 },
	{ path: "/blogs", changeFrequency: "daily" as const, priority: 0.9 },
	{ path: "/gallery", changeFrequency: "weekly" as const, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
	const staticEntries: MetadataRoute.Sitemap = locales.flatMap((lang) =>
		staticRoutes.map((route) => ({
			url: getLocalizedCanonicalUrl(lang, route.path),
			lastModified: new Date(),
			changeFrequency: route.changeFrequency,
			priority: route.priority,
			alternates: {
				languages: getLanguageAlternates(route.path),
			},
		}))
	);

	const blogEntries: MetadataRoute.Sitemap = locales.flatMap((lang) => {
		const posts = getAllBlogPosts(lang);
		return posts.map((post) => ({
			url: getLocalizedCanonicalUrl(lang, `/blogs/${post.slug}`),
			lastModified: post.lastModified
				? new Date(post.lastModified)
				: new Date(post.date),
			changeFrequency: "monthly" as const,
			priority: 0.7,
			alternates: {
				languages: getLanguageAlternates(`/blogs/${post.slug}`),
			},
		}));
	});

	return [...staticEntries, ...blogEntries];
}
