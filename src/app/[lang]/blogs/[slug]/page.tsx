import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogSlugs, getBlogBySlug } from "@/lib/blogs";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getMDXComponents } from "@root/mdx-components";
import { extractHeadingsFromMdx } from "@/lib/toc";
import TableOfContents from "@/components/table-of-contents";
import { getLocaleHref, isValidLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
	SEO_CONFIG,
	getImageUrl,
	getLanguageAlternates,
	getLocalizedCanonicalUrl,
	getOgLocale,
} from "@/lib/seo-config";
import {
	generateBlogPostingSchema,
	generateBreadcrumbSchema,
	renderJsonLd,
} from "@/lib/structured-data";

export const dynamicParams = false;

export async function generateStaticParams() {
	return locales.flatMap((lang) =>
		getAllBlogSlugs(lang).map((slug) => ({ lang, slug }))
	);
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
	const { lang, slug } = await params;
	if (!isValidLocale(lang)) return {};

	const dict = getDictionary(lang);
	const post = getBlogBySlug(slug, lang);

	if (!post) {
		return {
			title: dict.blogsPage.notFoundTitle,
		};
	}

	const canonicalUrl = getLocalizedCanonicalUrl(lang, `/blogs/${slug}`);
	const imageUrl = post.image
		? getImageUrl(post.image)
		: SEO_CONFIG.IMAGES.ogDefault;

	return {
		title: post.title,
		description: post.excerpt,
		keywords: [
			...SEO_CONFIG.DEFAULT_KEYWORDS,
			...(post.keywords || []),
			post.category,
		],
		authors: [{ name: post.author }],
		alternates: {
			canonical: canonicalUrl,
			languages: getLanguageAlternates(`/blogs/${slug}`),
		},
		openGraph: {
			type: "article",
			title: post.title,
			description: post.excerpt,
			url: canonicalUrl,
			locale: getOgLocale(lang),
			siteName: SEO_CONFIG.SITE_NAME,
			publishedTime: post.date,
			modifiedTime: post.lastModified || post.date,
			authors: [post.author],
			section: post.category,
			tags: post.keywords,
			images: [
				{
					url: imageUrl,
					width: 1200,
					height: 630,
					alt: post.title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: post.title,
			description: post.excerpt,
			images: [imageUrl],
			creator: SEO_CONFIG.SOCIAL.twitter,
		},
	};
}

export default async function BlogPost({
	params,
}: {
	params: Promise<{ lang: string; slug: string }>;
}) {
	const { lang, slug } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	const dict = getDictionary(lang);
	const post = getBlogBySlug(slug, lang);

	if (!post) {
		notFound();
	}

	const headings = extractHeadingsFromMdx(post.content);

	const { content } = await compileMDX({
		source: post.content,
		options: { parseFrontmatter: true },
		components: getMDXComponents(),
	});

	const blogPostingSchema = generateBlogPostingSchema(post, slug, lang);
	const breadcrumbSchema = generateBreadcrumbSchema([
		{
			name: dict.seo.breadcrumbHome,
			url: getLocalizedCanonicalUrl(lang, "/"),
		},
		{
			name: dict.seo.breadcrumbBlog,
			url: getLocalizedCanonicalUrl(lang, "/blogs"),
		},
		{
			name: post.title,
			url: getLocalizedCanonicalUrl(lang, `/blogs/${slug}`),
		},
	]);

	return (
		<>
			{/* Structured Data for SEO */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: renderJsonLd(blogPostingSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: renderJsonLd(breadcrumbSchema),
				}}
			/>

			<div
				className={
					headings.length > 0
						? "grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 items-start"
						: "max-w-4xl mx-auto"
				}
			>
				{headings.length > 0 && (
					<>
						<TableOfContents
							headings={headings}
							variant="mobile"
							title={dict.blogsPage.tocTitle}
						/>
						<TableOfContents
							headings={headings}
							variant="desktop"
							title={dict.blogsPage.tocTitle}
						/>
					</>
				)}

				{/* Main Content Card */}
				<div className="bg-white rounded-2xl shadow-xl overflow-hidden">
					{/* Content Area with Proper Padding */}
					<div className="px-6 py-8 md:px-12 md:py-12 lg:px-16 lg:py-14">
						{/* MDX Content */}
						<div
							className="prose prose-lg max-w-none"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{content}
						</div>
					</div>

					{/* Bottom Divider */}
					<div className="border-t-2 border-mint-green"></div>

					{/* Call to Action Section */}
					<div className="px-6 py-8 md:px-12 md:py-10 bg-gradient-to-br from-mint-green/30 to-white">
						<div className="text-center">
							<h3
								className="text-2xl font-bold text-foreground mb-3"
								style={{ fontFamily: "Poppins, sans-serif" }}
							>
								{dict.blogsPage.ctaTitle}
							</h3>
							<p
								className="text-muted-foreground mb-6 max-w-2xl mx-auto"
								style={{ fontFamily: "Poppins, sans-serif" }}
							>
								{dict.blogsPage.ctaSubtitle}
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<Link
									href={`${getLocaleHref(lang, "/")}#get-involved`}
									className="inline-block bg-jade-green hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.blogsPage.ctaContact}
								</Link>
								<Link
									href={getLocaleHref(lang, "/blogs")}
									className="inline-block border-2 border-jade-green text-jade-green hover:bg-jade-green hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.blogsPage.ctaMoreArticles}
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
