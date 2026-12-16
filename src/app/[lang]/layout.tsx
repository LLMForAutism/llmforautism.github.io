import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import "@/assets/css/globals.css";
import {
	defaultLocale,
	isValidLocale,
	locales,
	type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
	SEO_CONFIG,
	getLocalizedCanonicalUrl,
	getOgLocale,
} from "@/lib/seo-config";

const poppins = Poppins({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
	return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang: rawLang } = await params;
	const lang: Locale = isValidLocale(rawLang) ? rawLang : defaultLocale;
	const dict = getDictionary(lang);

	return {
		metadataBase: new URL(SEO_CONFIG.SITE_URL),
		title: {
			default: dict.seo.siteTitle,
			template: `%s | ${SEO_CONFIG.SITE_NAME}`,
		},
		description: dict.seo.siteDescription,
		keywords: SEO_CONFIG.DEFAULT_KEYWORDS,
		authors: [{ name: SEO_CONFIG.ORGANIZATION.name }],
		creator: SEO_CONFIG.ORGANIZATION.name,
		publisher: SEO_CONFIG.ORGANIZATION.name,
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},
		icons: {
			icon: "/favicon.ico",
			shortcut: "/favicon.png",
			apple: "/favicon.png",
		},
		openGraph: {
			type: "website",
			locale: getOgLocale(lang),
			url: getLocalizedCanonicalUrl(lang, "/"),
			siteName: SEO_CONFIG.SITE_NAME,
			title: dict.seo.siteTitle,
			description: dict.seo.siteDescription,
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
			site: SEO_CONFIG.SOCIAL.twitter,
			creator: SEO_CONFIG.SOCIAL.twitter,
			title: dict.seo.siteTitle,
			description: dict.seo.siteDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function LangLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ lang: string }>;
}>) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	return (
		<html lang={lang}>
			<body className={poppins.className}>{children}</body>
		</html>
	);
}
