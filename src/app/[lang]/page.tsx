import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutUs from "@/components/about-us";
import Collaboration from "@/components/collaboration";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import OurJourney from "@/components/our-jouney";
import ProjectShowcase from "@/components/project-showcase";
import VisiMisi from "@/components/visi-misi";
import Gallery from "@/components/gallery";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
	SEO_CONFIG,
	getLanguageAlternates,
	getLocalizedCanonicalUrl,
	getOgLocale,
} from "@/lib/seo-config";
import {
	generateOrganizationSchema,
	generateWebSiteSchema,
	renderJsonLd,
} from "@/lib/structured-data";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang } = await params;
	if (!isValidLocale(lang)) return {};
	const dict = getDictionary(lang);

	return {
		title: dict.seo.homeTitle,
		description: dict.seo.siteDescription,
		alternates: {
			canonical: getLocalizedCanonicalUrl(lang, "/"),
			languages: getLanguageAlternates("/"),
		},
		openGraph: {
			title: dict.seo.siteTitle,
			description: dict.seo.siteDescription,
			url: getLocalizedCanonicalUrl(lang, "/"),
			locale: getOgLocale(lang),
			type: "website",
			images: [
				{
					url: SEO_CONFIG.IMAGES.ogDefault,
					width: 1200,
					height: 630,
					alt: SEO_CONFIG.SITE_NAME,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: dict.seo.siteTitle,
			description: dict.seo.siteDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function Home({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	const organizationSchema = generateOrganizationSchema(lang);
	const websiteSchema = generateWebSiteSchema(lang);

	return (
		<div className="bg-whitesmoke">
			{/* Structured Data for SEO */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: renderJsonLd(organizationSchema),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: renderJsonLd(websiteSchema),
				}}
			/>

			<Navbar lang={lang} />
			<Hero lang={lang} />
			<VisiMisi lang={lang} />
			<Collaboration lang={lang} />
			<OurJourney lang={lang} />
			<ProjectShowcase lang={lang} />
			<Gallery lang={lang} />
			<AboutUs lang={lang} />
			<Footer lang={lang} />
		</div>
	);
}
