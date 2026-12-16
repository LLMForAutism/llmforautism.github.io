import { describe, expect, it } from "vitest";
import {
	getLanguageAlternates,
	getLocalizedCanonicalUrl,
	getOgLocale,
} from "@/lib/seo-config";
import { generateBlogPostingSchema } from "@/lib/structured-data";
import { getBlogBySlug } from "@/lib/blogs";

describe("seo helpers", () => {
	it("builds localized canonical URLs and hreflang alternates", () => {
		expect(getLocalizedCanonicalUrl("id", "/")).toBe(
			"https://llmforautism.github.io/id"
		);
		expect(getLocalizedCanonicalUrl("en", "/projects")).toBe(
			"https://llmforautism.github.io/en/projects"
		);
		expect(getLanguageAlternates("/about")).toEqual({
			id: "https://llmforautism.github.io/id/about",
			en: "https://llmforautism.github.io/en/about",
			"x-default": "https://llmforautism.github.io/id/about",
		});
		expect(getOgLocale("id")).toBe("id_ID");
		expect(getOgLocale("en")).toBe("en_US");
	});

	it("generates BlogPosting schema with matching inLanguage", () => {
		const post = getBlogBySlug("selamat-datang-di-llmforautism", "en");
		expect(post).not.toBeNull();
		const schema = generateBlogPostingSchema(
			post!,
			"selamat-datang-di-llmforautism",
			"en"
		);
		expect(schema.inLanguage).toBe("en-US");
		expect(schema.mainEntityOfPage["@id"]).toBe(
			"https://llmforautism.github.io/en/blogs/selamat-datang-di-llmforautism"
		);
	});
});
