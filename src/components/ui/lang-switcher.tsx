"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { defaultLocale, isValidLocale, type Locale } from "@/i18n/config";

export default function LangSwitcher() {
	const params = useParams<{ lang?: string }>();
	const pathname = usePathname();
	const router = useRouter();

	const currentLang: Locale =
		params?.lang && isValidLocale(params.lang) ? params.lang : defaultLocale;

	const changeWebLang = (targetLang: Locale) => {
		if (targetLang === currentLang) return;
		try {
			window.localStorage.setItem("preferred-lang", targetLang);
		} catch {
			// Ignore storage errors in restricted environments
		}

		const segments = pathname.split("/");
		if (segments[1] && isValidLocale(segments[1])) {
			segments[1] = targetLang;
			router.push(segments.join("/") || `/${targetLang}`);
		} else {
			router.push(`/${targetLang}`);
		}
	};

	return (
		<div className="flex gap-3 justify-center items-center hover:scale-105 transition-transform duration-200">
			<button
				type="button"
				aria-label="Bahasa Indonesia"
				aria-pressed={currentLang === "id"}
				className={`h-10 w-10 rounded-full cursor-pointer font-semibold transition-opacity duration-200 ${
					currentLang === "id"
						? "bg-jade-green text-white opacity-100"
						: "opacity-50 hover:opacity-100"
				}`}
				onClick={() => changeWebLang("id")}
			>
				ID
			</button>

			<button
				type="button"
				aria-label="English"
				aria-pressed={currentLang === "en"}
				className={`h-10 w-10 rounded-full cursor-pointer font-semibold transition-opacity duration-200 ${
					currentLang === "en"
						? "bg-jade-green text-white opacity-100"
						: "opacity-50 hover:opacity-100"
				}`}
				onClick={() => changeWebLang("en")}
			>
				EN
			</button>
		</div>
	);
}
