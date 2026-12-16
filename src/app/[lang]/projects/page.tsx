import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProjectCard from "@/components/ui/project-card";
import { getProjects } from "@/repositories/projects";
import { getLocaleHref, isValidLocale } from "@/i18n/config";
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
		title: dict.seo.projectsTitle,
		description: dict.seo.projectsDescription,
		alternates: {
			canonical: getLocalizedCanonicalUrl(lang, "/projects"),
			languages: getLanguageAlternates("/projects"),
		},
		openGraph: {
			title: `${dict.seo.projectsTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.projectsDescription,
			url: getLocalizedCanonicalUrl(lang, "/projects"),
			locale: getOgLocale(lang),
			type: "website",
			images: [
				{
					url: SEO_CONFIG.IMAGES.ogDefault,
					width: 1200,
					height: 630,
					alt: `${dict.seo.projectsTitle} - ${SEO_CONFIG.SITE_NAME}`,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: `${dict.seo.projectsTitle} - ${SEO_CONFIG.SITE_NAME}`,
			description: dict.seo.projectsDescription,
			images: [SEO_CONFIG.IMAGES.ogDefault],
		},
	};
}

export default async function ProjectsPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isValidLocale(lang)) {
		notFound();
	}

	const dict = getDictionary(lang);
	const projects = getProjects(lang);

	return (
		<div className="bg-whitesmoke min-h-screen">
			<Navbar lang={lang} />

			{/* Hero Section */}
			<section className="bg-gradient-to-b from-mint-green to-whitesmoke py-20 md:py-32 mt-20">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center">
						<h1
							className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<span className="text-foreground">
								{dict.projectsPage.heroTitlePrefix}{" "}
							</span>
							<span className="text-jade-green">
								{dict.projectsPage.heroTitleHighlight}
							</span>
						</h1>
						<p
							className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.projectsPage.heroSubtitle}
						</p>
					</div>
				</div>
			</section>

			{/* Projects List */}
			<section className="py-12 md:py-20">
				<div className="container mx-auto px-4">
					<div className="space-y-16 max-w-6xl mx-auto">
						{projects.map((project) => (
							<div
								key={project.idHtml}
								className="bg-white rounded-3xl shadow-lg border border-border/60 p-6 md:p-10 space-y-8"
							>
								<ProjectCard
									project={project}
									statusLabels={dict.projects.status}
								/>

								{/* Project Details */}
								<div className="border-t border-border pt-6 grid md:grid-cols-2 gap-6 items-start">
									{project.highlights && project.highlights.length > 0 && (
										<div>
											<h3
												className="text-sm font-semibold uppercase tracking-wider text-jade-green mb-3"
												style={{ fontFamily: "Poppins, sans-serif" }}
											>
												{dict.projectsPage.highlightsLabel}
											</h3>
											<ul
												className="space-y-2 text-sm md:text-base text-muted-foreground"
												style={{ fontFamily: "Poppins, sans-serif" }}
											>
												{project.highlights.map((item) => (
													<li key={item} className="flex items-start gap-2.5">
														<span className="text-jade-green font-bold mt-0.5">
															•
														</span>
														<span>{item}</span>
													</li>
												))}
											</ul>
										</div>
									)}

									<div className="space-y-5">
										{project.techStack && project.techStack.length > 0 && (
											<div>
												<h3
													className="text-sm font-semibold uppercase tracking-wider text-jade-green mb-3"
													style={{ fontFamily: "Poppins, sans-serif" }}
												>
													{dict.projectsPage.techStackLabel}
												</h3>
												<div className="flex flex-wrap gap-2">
													{project.techStack.map((tech) => (
														<span
															key={tech}
															className="px-3 py-1 rounded-full bg-mint-green/40 text-foreground text-xs md:text-sm font-medium border border-mint-green"
															style={{ fontFamily: "Poppins, sans-serif" }}
														>
															{tech}
														</span>
													))}
												</div>
											</div>
										)}
									</div>
								</div>
							</div>
						))}
					</div>

					{/* Collaboration CTA */}
					<div className="max-w-4xl mx-auto mt-16 bg-gradient-to-br from-mint-green/40 to-white rounded-2xl p-8 md:p-10 text-center border border-mint-green shadow-md">
						<h2
							className="text-2xl md:text-3xl font-bold text-foreground mb-3"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.projectsPage.ctaTitle}
						</h2>
						<p
							className="text-muted-foreground mb-6 max-w-2xl mx-auto"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.projectsPage.ctaSubtitle}
						</p>
						<Link
							href={`${getLocaleHref(lang, "/")}#get-involved`}
							className="inline-block bg-jade-green hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.projectsPage.ctaButton}
						</Link>
					</div>
				</div>
			</section>

			<Footer lang={lang} />
		</div>
	);
}
