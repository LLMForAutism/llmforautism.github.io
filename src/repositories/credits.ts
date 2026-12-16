export interface DesignerLink {
	label: string;
	href: string;
	icon: "website" | "instagram" | "linkedin" | "github";
}

export interface DesignerCredit {
	name: string;
	role: string;
	website: string;
	links: DesignerLink[];
}

export const webDesignerCredit: DesignerCredit = {
	name: "Petrus Tyang Agung Rosario",
	role: "Web Designer",
	website: "https://ptrsdev.com/",
	links: [
		{
			label: "Website",
			href: "https://ptrsdev.com/",
			icon: "website",
		},
		{
			label: "Instagram",
			href: "https://www.instagram.com/petrustyangagungrosario",
			icon: "instagram",
		},
		{
			label: "LinkedIn",
			href: "https://linkedin.com/in/petrus-rosario",
			icon: "linkedin",
		},
		{
			label: "GitHub",
			href: "https://github.com/petrusthelastking",
			icon: "github",
		},
	],
};
