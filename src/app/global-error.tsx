"use client";

import { useEffect } from "react";
import Link from "next/link";
import "@/assets/css/globals.css";

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<html lang="id">
			<body className="bg-whitesmoke min-h-screen flex items-center justify-center p-4">
				<div className="max-w-lg w-full bg-white rounded-3xl shadow-xl border border-border/60 p-8 md:p-10 text-center">
					<h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
						An Unexpected Error Occurred
					</h1>
					<p className="text-muted-foreground mb-6">
						Sorry, something went wrong. Please try again or return to the home
						page.
					</p>
					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<button
							type="button"
							onClick={reset}
							className="bg-jade-green hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
						>
							Try Again
						</button>
						<Link
							href="/id/"
							className="border-2 border-jade-green text-jade-green hover:bg-jade-green hover:text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
						>
							Back to Home
						</Link>
					</div>
				</div>
			</body>
		</html>
	);
}
