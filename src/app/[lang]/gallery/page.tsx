import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import GalleryView from "@/components/gallery-view";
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
		title: dict.seo.galleryTitle,
		description: dict.seo.galleryDescription,
		alternates: {
			canonical: getLocalizedCanonicalUrl(lang, "/gallery"),
			languages: getLanguageAlternates("/gallery"),
		},
		openGraph: {
			title: `${dict.seo.galleryTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.galleryDescription,
			url: getLocalizedCanonicalUrl(lang, "/gallery"),
			locale: getOgLocale(lang),
			type: "website",
			images: [
				{
					url: SEO_CONFIG.IMAGES.ogDefault,
					width: 1200,
					height: 630,
					alt: `${dict.seo.galleryTitle} - ${SEO_CONFIG.SITE_NAME}`,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: `${dict.seo.galleryTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.galleryDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function GalleryPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	return (
		<div className="bg-whitesmoke min-h-screen">
			<Navbar lang={lang} />
			<GalleryView lang={lang} />
			<Footer lang={lang} />
		</div>
	);
}
