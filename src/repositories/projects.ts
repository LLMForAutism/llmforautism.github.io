import type { Locale } from "@/i18n/config";

export interface Project {
	idHtml: string;
	title: string;
	subtitle: string;
	description: string;
	date: string;
	imageUrl: string;
	imagePosition: "left" | "right";
	status: "done" | "ongoing" | "planned";
	highlights?: string[];
	techStack?: string[];
}

const projectsByLocale: Record<Locale, Project[]> = {
	id: [
		{
			idHtml: "project-ceriaku",
			title: "Aplikasi Mobile Prototipe - Ceriaku",
			subtitle: "Inovasi Terapi Autisme Berbasis AI",
			description:
				"Ceriaku adalah prototipe aplikasi terapi digital yang kami rancang untuk membawa kebahagiaan bagi anak autisme. Aplikasi ini mengintegrasikan kekuatan AI (LLM) yang ramah anak dengan metode terapi teruji (seperti ABC, FCT, dan Roleplay) serta gamifikasi yang menarik. Ini adalah langkah awal kami mewujudkan terapi yang ceria dan mudah diakses.",
			date: "Feb-Okt 2025",
			imageUrl: "/images/projects/ceriaku-prototype-project.webp",
			imagePosition: "left",
			status: "done",
			highlights: [
				"Fitur interaktif meliputi percakapan (chitchat), text-to-speech, speech-to-text, dan permainan edukatif.",
				"Terinspirasi oleh pendekatan terapi Applied Behavior Analysis (ABA) dan Behavioral Intervention Technologies (BIT).",
				"Dirancang untuk digunakan anak dengan pendampingan orang tua atau pengasuh.",
			],
			techStack: [
				"Artificial Intelligence (AI)",
				"Large Language Model (LLM)",
				"Text-to-Speech",
				"Speech-to-Text",
			],
		},
		{
			idHtml: "project-a-voice-for-you",
			title: "A Voice for You",
			subtitle: "Inovasi Komunikasi Nonverbal untuk Anak Autisme Indonesia",
			description:
				"Berdasarkan riset mendalam dan masukan langsung dari Malang Autism Center (MAC), kami mengidentifikasi kebutuhan mendesak akan alat bantu komunikasi nonverbal (AAC) yang disesuaikan dengan konteks Indonesia. Proyek ini berfokus pada pengembangan platform intuitif untuk membantu anak dengan autisme mengekspresikan diri.",
			date: "Juli 2025 - Sekarang",
			imageUrl: "/images/projects/a-voice-for-you-mockup-project.webp",
			imagePosition: "right",
			status: "ongoing",
			highlights: [
				"Berfokus pada komunikasi nonverbal (AAC) yang disesuaikan dengan konteks bahasa dan keseharian di Indonesia.",
				"Dikembangkan berdasarkan riset dan masukan langsung dari Malang Autism Center (MAC).",
				"Mendukung antarmuka berbasis kategori visual dan output suara (text-to-speech).",
			],
			techStack: ["Komunikasi Visual (AAC)", "Text-to-Speech"],
		},
	],
	en: [
		{
			idHtml: "project-ceriaku",
			title: "Mobile App Prototype - Ceriaku",
			subtitle: "AI-Powered Autism Therapy Innovation",
			description:
				"Ceriaku is a digital therapy app prototype designed to bring joy to children with autism. It combines child-friendly AI (LLM) with proven therapy methods (such as ABC, FCT, and Roleplay) and engaging gamification—our first step toward cheerful and accessible therapy.",
			date: "Feb-Oct 2025",
			imageUrl: "/images/projects/ceriaku-prototype-project.webp",
			imagePosition: "left",
			status: "done",
			highlights: [
				"Interactive features including chitchat, text-to-speech, speech-to-text, and educational games.",
				"Inspired by Applied Behavior Analysis (ABA) and Behavioral Intervention Technologies (BIT).",
				"Designed to be used with guidance from parents or caregivers.",
			],
			techStack: [
				"Artificial Intelligence (AI)",
				"Large Language Model (LLM)",
				"Text-to-Speech",
				"Speech-to-Text",
			],
		},
		{
			idHtml: "project-a-voice-for-you",
			title: "A Voice for You",
			subtitle:
				"Nonverbal Communication Innovation for Indonesian Children with Autism",
			description:
				"Based on in-depth research and direct feedback from Malang Autism Center (MAC), we identified an urgent need for a nonverbal communication (AAC) tool tailored to the Indonesian context. This project focuses on building an intuitive platform to help children with autism express themselves.",
			date: "July 2025 - Present",
			imageUrl: "/images/projects/a-voice-for-you-mockup-project.webp",
			imagePosition: "right",
			status: "ongoing",
			highlights: [
				"Focused on nonverbal communication (AAC) tailored to the Indonesian language and everyday context.",
				"Informed by research and direct feedback from Malang Autism Center (MAC).",
				"Supports category-based visual cards and text-to-speech output.",
			],
			techStack: ["Visual Communication (AAC)", "Text-to-Speech"],
		},
	],
};

export function getProjects(locale: Locale = "id"): Project[] {
	return projectsByLocale[locale] ?? projectsByLocale.id;
}

export const projects = projectsByLocale.id;
