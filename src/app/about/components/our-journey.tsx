import Roadmap from "../models/roadmap";
import RoadmapItem from "./ui/journey-item";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const roadmapsByLocale: Record<Locale, Roadmap[]> = {
	id: [
		{
			date: new Date("2024-09"),
			activity: "Gabriel memulai ide terkait solusi terapi anak autisme",
		},
		{
			date: new Date("2024-11"),
			activity:
				"Ditemukan sebuah solusi yang bisa membantu terapi anak autisme, yaitu melalui LLM",
		},
		{
			date: new Date("2025-02"),
			activity: "Memulai kerja sama dengan MAC",
		},
		{
			date: new Date("2025-02"),
			activity:
				"Memulai proyek dengan fokus membantu komunikasi verbal anak autisme",
		},
		{
			date: new Date("2025-06"),
			activity:
				"Memulai proyek dengan fokus membantu komunikasi non-verbal anak autisme",
		},
		{
			date: new Date("2025-09"),
			activity:
				"Kami mencoba mendaftarkan inovasi penerapan LLM untuk autisme pada kompetisi KMIPN 2025",
		},
		{
			date: new Date("2025-10"),
			activity:
				"Hasil inovasi kami berhasil mendapatkan nominasi juara 2 dalam kategori kerja sama tim dalam bidang cipta inovasi",
		},
		{
			date: new Date("2025-11"),
			activity:
				"Kami terus berlanjut mengembangkan teknologi LLM untuk para anak autisme",
		},
	],
	en: [
		{
			date: new Date("2024-09"),
			activity: "Gabriel initiated the idea for an autism therapy solution",
		},
		{
			date: new Date("2024-11"),
			activity:
				"Identified Large Language Models (LLMs) as a promising approach to support autism therapy",
		},
		{
			date: new Date("2025-02"),
			activity: "Started collaboration with Malang Autism Center (MAC)",
		},
		{
			date: new Date("2025-02"),
			activity:
				"Launched a project focused on supporting verbal communication for children with autism",
		},
		{
			date: new Date("2025-06"),
			activity:
				"Launched a project focused on supporting nonverbal communication for children with autism",
		},
		{
			date: new Date("2025-09"),
			activity:
				"Submitted our LLM-for-autism innovation to the KMIPN 2025 national competition",
		},
		{
			date: new Date("2025-10"),
			activity:
				"Our innovation won 2nd Place in the Team Collaboration ICT Innovation category",
		},
		{
			date: new Date("2025-11"),
			activity:
				"Continued developing LLM-based assistive technology for children with autism",
		},
	],
};

export default function OurRoadmap({
	lang = defaultLocale,
}: {
	lang?: Locale;
}) {
	const dict = getDictionary(lang);
	const roadmaps = roadmapsByLocale[lang] ?? roadmapsByLocale.id;

	return (
		<section className="py-16 md:py-24 bg-gradient-to-b from-whitesmoke to-whitesmoke">
			<div className="container mx-auto px-4">
				{/* Section Header */}
				<div className="text-center mb-12 md:mb-16">
					<h2
						className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						<span className="text-foreground">
							{dict.aboutPage.roadmapTitlePrefix}{" "}
						</span>
						<span className="text-jade-green">
							{dict.aboutPage.roadmapTitleHighlight}
						</span>
					</h2>
					<p
						className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.aboutPage.roadmapSubtitle}
					</p>
				</div>

				{/* Timeline */}
				<div className="max-w-4xl mx-auto">
					{roadmaps.map((item, index) => (
						<RoadmapItem
							key={item.activity}
							index={index}
							roadmap={item}
							roadmapsLength={roadmaps.length}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
