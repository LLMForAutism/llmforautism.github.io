"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
	defaultLocale,
	getLocaleHref,
	isValidLocale,
	type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function LangError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const params = useParams<{ lang?: string }>();
	const lang: Locale =
		params?.lang && isValidLocale(params.lang) ? params.lang : defaultLocale;
	const dict = getDictionary(lang);

	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="bg-whitesmoke min-h-screen flex flex-col">
			<Navbar lang={lang} />

			<main className="flex-1 flex items-center justify-center bg-gradient-to-b from-mint-green/60 to-whitesmoke pt-28 pb-16 px-4">
				<div className="max-w-xl w-full bg-white rounded-3xl shadow-xl border border-border/60 p-8 md:p-12 text-center">
					<div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-6">
						<AlertTriangle className="w-8 h-8" aria-hidden="true" />
					</div>

					<span
						className="inline-block bg-red-50 text-red-600 px-4 py-1 rounded-full text-sm font-bold tracking-wide mb-4"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.errorPage.badge}
					</span>

					<h1
						className="text-3xl md:text-4xl font-bold text-foreground mb-4"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.errorPage.title}
					</h1>

					<p
						className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8"
						style={{ fontFamily: "Poppins, sans-serif" }}
					>
						{dict.errorPage.description}
					</p>

					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<button
							type="button"
							onClick={reset}
							className="inline-flex items-center justify-center gap-2 bg-jade-green hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md cursor-pointer"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<RotateCcw className="w-4 h-4" aria-hidden="true" />
							<span>{dict.errorPage.tryAgain}</span>
						</button>
						<Link
							href={getLocaleHref(lang, "/")}
							className="inline-flex items-center justify-center gap-2 border-2 border-jade-green text-jade-green hover:bg-jade-green hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200"
							style={{ fontFamily: "Poppins, sans-serif" }}
						>
							<ArrowLeft className="w-4 h-4" aria-hidden="true" />
							<span>{dict.errorPage.backHome}</span>
						</Link>
					</div>
				</div>
			</main>

			<Footer lang={lang} />
		</div>
	);
}
