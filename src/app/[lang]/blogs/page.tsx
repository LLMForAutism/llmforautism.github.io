import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog-card";
import { getAllBlogPosts } from "@/lib/blogs";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
	SEO_CONFIG,
	getLanguageAlternates,
	getLocalizedCanonicalUrl,
	getOgLocale,
} from "@/lib/seo-config";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang } = await params;
	if (!isValidLocale(lang)) return {};
	const dict = getDictionary(lang);

	return {
		title: dict.seo.blogsTitle,
		description: dict.seo.blogsDescription,
		keywords: [
			...SEO_CONFIG.DEFAULT_KEYWORDS,
			"blog autism",
			"artikel autism",
			"informasi autism",
			"cerita autism",
			"tips orang tua autism",
		],
		alternates: {
			canonical: getLocalizedCanonicalUrl(lang, "/blogs"),
			languages: getLanguageAlternates("/blogs"),
		},
		openGraph: {
			title: dict.seo.blogsOgTitle,
			description: dict.seo.blogsOgDescription,
			url: getLocalizedCanonicalUrl(lang, "/blogs"),
			locale: getOgLocale(lang),
			type: "website",
			images: [
				{
					url: SEO_CONFIG.IMAGES.ogDefault,
					width: 1200,
					height: 630,
					alt: dict.seo.blogsOgTitle,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: dict.seo.blogsOgTitle,
			description: dict.seo.blogsOgDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function BlogsPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	const dict = getDictionary(lang);
	const blogPosts = getAllBlogPosts(lang);

	return (
		<>
			{/* Hero Section */}
			<section className="bg-gradient-to-b from-mint-green to-whitesmoke py-20 md:py-32 mt-20">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center">
						<h1
							className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<span className="text-foreground">
								{dict.blogsPage.heroTitlePrefix}{" "}
							</span>
							<span className="text-jade-green">
								{dict.blogsPage.heroTitleHighlight}
							</span>
						</h1>
						<p
							className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.blogsPage.heroSubtitle}
						</p>
					</div>
				</div>
			</section>

			{/* Blog Grid */}
			<section className="py-16 md:py-24">
				<div className="container mx-auto px-4">
					{blogPosts.length === 1 ? (
						<div className="max-w-md mx-auto">
							<BlogCard {...blogPosts[0]} lang={lang} />
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{blogPosts.map((post) => (
								<BlogCard key={post.slug} {...post} lang={lang} />
							))}
						</div>
					)}
				</div>
			</section>
		</>
	);
}
