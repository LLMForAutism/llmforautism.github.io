import { getProjects } from "@/repositories/projects";
import ProjectCard from "./ui/project-card";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function ProjectShowcase({
	lang = defaultLocale,
}: {
	lang?: Locale;
}) {
	const dict = getDictionary(lang);
	const projects = getProjects(lang);

	return (
		<section className="bg-whitesmoke py-20 md:py-32">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-16 max-w-4xl mx-auto">
					<h2
						className="text-4xl md:text-5xl font-bold mb-6"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.projects.headingPrefix}{" "}
						<span className="text-jade-green">
							{dict.projects.headingHighlight}
						</span>
					</h2>
					<p
						className="text-muted-foreground text-base md:text-lg leading-relaxed"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.projects.subtitle}
					</p>
				</div>

				{/* Project Cards */}
				<div className="space-y-24 max-w-6xl mx-auto">
					{projects.map((project) => (
						<ProjectCard
							key={project.idHtml}
							project={project}
							statusLabels={dict.projects.status}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
