"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { defaultLocale, isValidLocale } from "@/i18n/config";

export default function RootRedirectPage() {
	const router = useRouter();

	useEffect(() => {
		let target = defaultLocale;
		try {
			const stored = window.localStorage.getItem("preferred-lang");
			if (stored && isValidLocale(stored)) {
				target = stored;
			} else if (
				typeof navigator !== "undefined" &&
				navigator.language.toLowerCase().startsWith("en")
			) {
				target = "en";
			}
		} catch {
			// Fallback to defaultLocale
		}
		router.replace(`/${target}/`);
	}, [router]);

	return (
		<main className="min-h-screen bg-whitesmoke flex items-center justify-center p-6 text-center">
			<meta httpEquiv="refresh" content="0;url=/id/" />
			<p className="text-muted-foreground text-sm">
				Redirecting to{" "}
				<Link href="/id/" className="text-jade-green underline">
					LLMForAutism
				</Link>
				...
			</p>
		</main>
	);
}
