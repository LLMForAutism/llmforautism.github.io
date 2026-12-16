import Image from "next/image";
import visitToMac from "@/assets/img/kunjungan-ke-mac.jpg";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function AboutUs({ lang = defaultLocale }: { lang?: Locale }) {
	const dict = getDictionary(lang);
	return (
		<>
			{/* Hero Section */}
			<section className="bg-gradient-to-b from-mint-green to-whitesmoke py-20 md:py-32 mt-20">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center">
						<h1
							className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<span className="text-foreground">
								{dict.aboutPage.heroTitlePrefix}{" "}
							</span>
							<span className="text-jade-green">
								{dict.aboutPage.heroTitleHighlight}
							</span>
						</h1>
						<p
							className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							{dict.aboutPage.heroSubtitle}
						</p>
					</div>
				</div>
			</section>

			{/* Main Content Section */}
			<section className="py-16 md:py-24">
				<div className="container mx-auto px-4">
					<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
						{/* Image */}
						<div className="order-1 lg:order-2">
							<div className="relative rounded-2xl overflow-hidden shadow-2xl">
								<Image
									src={visitToMac}
									alt={dict.aboutPage.imageAlt}
									className="w-full h-auto object-cover"
								/>
							</div>
						</div>

						{/* Content */}
						<div className="order-2 lg:order-1 space-y-8">
							{/* About Description */}
							<div>
								<p
									className="text-base md:text-lg text-muted-foreground leading-relaxed"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.aboutPage.aboutParagraph}
								</p>
							</div>

							{/* Divider */}
							<div className="flex justify-center lg:justify-start">
								<hr className="w-24 border-t-2 border-jade-green" />
							</div>

							{/* Vision */}
							<div className="bg-white p-6 rounded-xl shadow-md border border-border">
								<h2
									className="font-bold text-2xl md:text-3xl mb-4 text-jade-green"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.aboutPage.visionTitle}
								</h2>
								<p
									className="text-base md:text-lg text-muted-foreground leading-relaxed"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.aboutPage.visionText}
								</p>
							</div>

							{/* Mission */}
							<div className="bg-white p-6 rounded-xl shadow-md border border-border">
								<h2
									className="font-bold text-2xl md:text-3xl mb-4 text-jade-green"
									style={{ fontFamily: "Poppins, sans-serif" }}
								>
									{dict.aboutPage.missionTitle}
								</h2>
								<ul className="space-y-3 text-base md:text-lg text-muted-foreground">
									{dict.aboutPage.missions.map((mission) => (
										<li
											key={mission}
											className="flex items-start gap-3"
											style={{ fontFamily: "Poppins, sans-serif" }}
										>
											<span className="text-jade-green font-bold mt-1 flex-shrink-0">
												•
											</span>
											<span className="leading-relaxed">{mission}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
