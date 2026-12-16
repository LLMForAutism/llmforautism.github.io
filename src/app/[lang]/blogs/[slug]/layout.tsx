import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocaleHref, isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function BlogPostLayout({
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
	const dict = getDictionary(lang);

	return (
		<>
			{/* Hero Section with Gradient Background */}
			<section className="bg-gradient-to-b from-mint-green to-whitesmoke pt-32 pb-12 md:pt-40 md:pb-16">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						{/* Back to Blog Link */}
						<Link
							href={getLocaleHref(lang, "/blogs")}
							className="inline-flex items-center gap-2 text-jade-green hover:text-primary-dark transition-colors duration-200 mb-6 group"
						>
							<ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
							<span
								className="font-medium"
								style={{ fontFamily: "Poppins, sans-serif" }}
							>
								{dict.blogsPage.backToBlog}
							</span>
						</Link>
					</div>
				</div>
			</section>

			{/* Blog Post Container */}
			<article className="pb-16 md:pb-24 -mt-8">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						{children}

						{/* Share Section */}
						<div className="mt-8 text-center">
							<p
								className="text-sm text-muted-foreground"
								style={{ fontFamily: "Poppins, sans-serif" }}
							>
								{dict.blogsPage.sharePrompt}
							</p>
						</div>
					</div>
				</div>
			</article>
		</>
	);
}
