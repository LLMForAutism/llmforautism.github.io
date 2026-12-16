import { isValidElement, type ReactNode } from "react";

export interface TocHeading {
	id: string;
	text: string;
	level: 2 | 3;
}

/**
 * Strips inline markdown syntax (bold, italic, code, links) from a heading line.
 */
function stripMarkdown(text: string): string {
	return text
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[`*_~]/g, "")
		.trim();
}

/**
 * Converts heading text into a URL-safe anchor ID.
 */
export function slugifyHeading(text: string): string {
	return text
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-")
		.replace(/-+/g, "-");
}

/**
 * Recursively extracts plain text from ReactNode children.
 */
export function extractNodeText(node: ReactNode): string {
	if (typeof node === "string" || typeof node === "number") {
		return String(node);
	}
	if (Array.isArray(node)) {
		return node.map(extractNodeText).join("");
	}
	if (isValidElement<{ children?: ReactNode }>(node)) {
		return extractNodeText(node.props.children);
	}
	return "";
}

/**
 * Extracts h2 (##) and h3 (###) headings from raw MDX content, skipping fenced code blocks.
 */
export function extractHeadingsFromMdx(mdxContent: string): TocHeading[] {
	const headings: TocHeading[] = [];
	const lines = mdxContent.split(/\r?\n/);
	let inCodeBlock = false;

	for (const line of lines) {
		if (/^```/.test(line.trim())) {
			inCodeBlock = !inCodeBlock;
			continue;
		}
		if (inCodeBlock) continue;

		const match = line.match(/^(#{2,3})\s+(.+)$/);
		if (!match) continue;

		const level = match[1].length as 2 | 3;
		const text = stripMarkdown(match[2]);
		const id = slugifyHeading(text);

		if (id) {
			headings.push({ id, text, level });
		}
	}

	return headings;
}
