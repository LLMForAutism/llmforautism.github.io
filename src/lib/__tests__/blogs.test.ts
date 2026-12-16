import { describe, expect, it } from "vitest";
import { getAllBlogPosts, getAllBlogSlugs, getBlogBySlug } from "@/lib/blogs";
import { locales } from "@/i18n/config";

describe("blogs loader", () => {
	it("loads at least one blog post for each supported locale", () => {
		for (const lang of locales) {
			const slugs = getAllBlogSlugs(lang);
			expect(slugs.length).toBeGreaterThan(0);

			const posts = getAllBlogPosts(lang);
			expect(posts.length).toBe(slugs.length);
			for (const post of posts) {
				expect(post.title.trim().length).toBeGreaterThan(0);
				expect(post.excerpt.trim().length).toBeGreaterThan(0);
				expect(post.content.trim().length).toBeGreaterThan(0);
			}
		}
	});

	it("keeps matching slugs across id and en locales", () => {
		const idSlugs = getAllBlogSlugs("id");
		const enSlugs = getAllBlogSlugs("en");
		expect(enSlugs).toEqual(idSlugs);

		for (const slug of idSlugs) {
			expect(getBlogBySlug(slug, "id")).not.toBeNull();
			expect(getBlogBySlug(slug, "en")).not.toBeNull();
		}
	});
});
