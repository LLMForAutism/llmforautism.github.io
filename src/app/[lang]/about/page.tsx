import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import AboutUs from "@/app/about/components/about-us";
import OurRoadmap from "@/app/about/components/our-journey";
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
		title: dict.seo.aboutTitle,
		description: dict.seo.aboutDescription,
		keywords: [
			...SEO_CONFIG.DEFAULT_KEYWORDS,
			"tentang llmforautism",
			"visi misi",
			"tim llmforautism",
			"organisasi autism",
		],
		alternates: {
			canonical: getLocalizedCanonicalUrl(lang, "/about"),
			languages: getLanguageAlternates("/about"),
		},
		openGraph: {
			title: `${dict.seo.aboutTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.aboutOgDescription,
			url: getLocalizedCanonicalUrl(lang, "/about"),
			locale: getOgLocale(lang),
			type: "website",
			images: [
				{
					url: SEO_CONFIG.IMAGES.ogDefault,
					width: 1200,
					height: 630,
					alt: `${dict.seo.aboutTitle} - ${SEO_CONFIG.SITE_NAME}`,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: `${dict.seo.aboutTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.aboutOgDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function About({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	return (
		<div className="bg-whitesmoke">
			<Navbar lang={lang} />
			<AboutUs lang={lang} />
			<OurRoadmap lang={lang} />
			<Footer lang={lang} />
		</div>
	);
}
