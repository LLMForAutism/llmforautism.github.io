import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/assets/css/globals.css";
import NotFoundView from "@/components/not-found-view";

const poppins = Poppins({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	title: "404 - Page Not Found | LLMForAutism",
	robots: {
		index: false,
		follow: false,
	},
};

export default function RootNotFoundPage() {
	return (
		<html lang="id">
			<body className={poppins.className}>
				<NotFoundView />
			</body>
		</html>
	);
}
