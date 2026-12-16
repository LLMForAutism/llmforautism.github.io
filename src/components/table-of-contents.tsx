"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";
import type { TocHeading } from "@/lib/toc";

interface TableOfContentsProps {
	headings: TocHeading[];
	variant: "mobile" | "desktop";
	title?: string;
}

/**
 * Responsive Table of Contents for blog articles.
 * Renders as a collapsible accordion on mobile and a sticky sidebar on desktop.
 */
export default function TableOfContents({
	headings,
	variant,
	title = "Daftar Isi",
}: TableOfContentsProps) {
	const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (headings.length === 0) return;

		const elements = headings
			.map((h) => document.getElementById(h.id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.find((entry) => entry.isIntersecting);
				if (visible?.target.id) {
					setActiveId(visible.target.id);
				}
			},
			{
				rootMargin: "-100px 0px -65% 0px",
				threshold: 0,
			}
		);

		elements.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [headings]);

	if (headings.length === 0) return null;

	const handleLinkClick = (
		e: React.MouseEvent<HTMLAnchorElement>,
		id: string
	) => {
		e.preventDefault();
		const target = document.getElementById(id);
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
			window.history.replaceState(null, "", `#${id}`);
			setActiveId(id);
		}
		if (variant === "mobile") {
			setIsOpen(false);
		}
	};

	const listContent = (
		<ul
			className="space-y-1.5 text-sm"
			style={{ fontFamily: "Poppins, sans-serif" }}
		>
			{headings.map((heading) => {
				const isActive = activeId === heading.id;
				return (
					<li key={heading.id}>
						<a
							href={`#${heading.id}`}
							onClick={(e) => handleLinkClick(e, heading.id)}
							className={`block py-1.5 px-3 rounded-lg transition-colors duration-150 leading-snug ${
								heading.level === 3 ? "pl-6 text-xs md:text-sm" : "font-medium"
							} ${
								isActive
									? "bg-mint-green/60 text-jade-green font-semibold"
									: "text-muted-foreground hover:text-foreground hover:bg-mint-green/25"
							}`}
						>
							{heading.text}
						</a>
					</li>
				);
			})}
		</ul>
	);

	if (variant === "mobile") {
		return (
			<nav
				aria-label={title}
				className="lg:hidden sticky top-20 z-30 mb-4 rounded-xl border border-mint-green bg-white/95 backdrop-blur-sm shadow-md overflow-hidden"
			>
				<button
					type="button"
					onClick={() => setIsOpen((prev) => !prev)}
					aria-expanded={isOpen}
					className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-foreground hover:bg-mint-green/20 transition-colors"
					style={{ fontFamily: "Poppins, sans-serif" }}
				>
					<span className="flex items-center gap-2 text-sm">
						<List className="w-4 h-4 text-jade-green" aria-hidden="true" />
						{title}
					</span>
					<ChevronDown
						className={`w-4 h-4 text-jade-green transition-transform duration-200 ${
							isOpen ? "rotate-180" : ""
						}`}
						aria-hidden="true"
					/>
				</button>
				{isOpen && (
					<div className="px-3 pb-3 pt-1 border-t border-mint-green/60 max-h-[60vh] overflow-y-auto">
						{listContent}
					</div>
				)}
			</nav>
		);
	}

	return (
		<aside className="hidden lg:block sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
			<nav
				aria-label={title}
				className="bg-white rounded-2xl shadow-xl p-5 border border-border/60"
			>
				<div
					className="flex items-center gap-2 font-bold text-foreground mb-4 pb-3 border-b-2 border-mint-green"
					style={{ fontFamily: "Poppins, sans-serif" }}
				>
					<List className="w-4 h-4 text-jade-green" aria-hidden="true" />
					<span className="text-base">{title}</span>
				</div>
				{listContent}
			</nav>
		</aside>
	);
}
