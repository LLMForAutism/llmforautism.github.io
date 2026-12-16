import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { isValidLocale } from "@/i18n/config";

export default async function BlogsLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	return (
		<div className="bg-whitesmoke min-h-screen">
			<Navbar lang={lang} />
			{children}
			<Footer lang={lang} />
		</div>
	);
}
