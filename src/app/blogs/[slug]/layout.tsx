import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BlogPostLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			{/* Hero Section with Gradient Background */}
			<section className="bg-gradient-to-b from-mint-green to-whitesmoke pt-32 pb-12 md:pt-40 md:pb-16">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						{/* Back to Blog Link */}
						<Link
							href="/blogs"
							className="inline-flex items-center gap-2 text-jade-green hover:text-primary-dark transition-colors duration-200 mb-6 group"
						>
							<ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
							<span
								className="font-medium"
								style={{ fontFamily: "Poppins, sans-serif" }}
							>
								Kembali ke Blog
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
								Bagikan artikel ini untuk membantu lebih banyak orang memahami
								autism
							</p>
						</div>
					</div>
				</div>
			</article>
		</>
	);
}
