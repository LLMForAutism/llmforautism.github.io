import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/assets/css/globals.css";
import { SEO_CONFIG, getLanguageAlternates } from "@/lib/seo-config";

const poppins = Poppins({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL(SEO_CONFIG.SITE_URL),
	title: SEO_CONFIG.SITE_TITLE,
	description: SEO_CONFIG.SITE_DESCRIPTION,
	alternates: {
		canonical: `${SEO_CONFIG.SITE_URL}/id/`,
		languages: getLanguageAlternates("/"),
	},
	icons: {
		icon: "/favicon.ico",
		shortcut: "/favicon.png",
		apple: "/favicon.png",
	},
};

export default function RootRedirectLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="id">
			<body className={poppins.className}>{children}</body>
		</html>
	);
}
