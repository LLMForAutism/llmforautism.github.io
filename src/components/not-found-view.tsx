"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { ArrowLeft, Compass } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
	defaultLocale,
	getLocaleHref,
	isValidLocale,
	type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function NotFoundView({ lang }: { lang?: Locale }) {
	const params = useParams<{ lang?: string }>();
	const pathname = usePathname();

	let resolvedLang: Locale = lang ?? defaultLocale;
	if (!lang) {
		if (params?.lang && isValidLocale(params.lang)) {
			resolvedLang = params.lang;
		} else if (pathname?.startsWith("/en")) {
			resolvedLang = "en";
		}
	}

	const dict = getDictionary(resolvedLang);

	return (
		<div className="bg-whitesmoke min-h-screen flex flex-col">
			<Navbar lang={resolvedLang} />

			<main className="flex-1 flex items-center justify-center bg-gradient-to-b from-mint-green/60 to-whitesmoke pt-28 pb-16 px-4">
				<div className="max-w-xl w-full bg-white rounded-3xl shadow-xl border border-border/60 p-8 md:p-12 text-center">
					<div className="w-16 h-16 rounded-2xl bg-mint-green/60 text-jade-green flex items-center justify-center mx-auto mb-6">
						<Compass className="w-8 h-8" aria-hidden="true" />
					</div>

					<span
						className="inline-block bg-jade-green/10 text-jade-green px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-4"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.notFound.badge}
					</span>

					<h1
						className="text-3xl md:text-4xl font-bold text-foreground mb-4"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.notFound.title}
					</h1>

					<p
						className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.notFound.description}
					</p>

					<div className="flex justify-center">
						<Link
							href={getLocaleHref(resolvedLang, "/")}
							className="inline-flex items-center justify-center gap-2 bg-jade-green hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<ArrowLeft className="w-4 h-4" aria-hidden="true" />
							<span>{dict.notFound.backHome}</span>
						</Link>
					</div>
				</div>
			</main>

			<Footer lang={resolvedLang} />
		</div>
	);
}
