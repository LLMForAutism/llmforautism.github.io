import { describe, expect, it } from "vitest";
import { extractHeadingsFromMdx, slugifyHeading } from "@/lib/toc";

describe("slugifyHeading", () => {
	it("converts headings into URL-safe anchor IDs", () => {
		expect(slugifyHeading("Siapa Kami?")).toBe("siapa-kami");
		expect(slugifyHeading("1. Ceriaku (Prototipe Aplikasi Mobile)")).toBe(
			"1-ceriaku-prototipe-aplikasi-mobile"
		);
		expect(slugifyHeading("Proyek yang Kami Kembangkan")).toBe(
			"proyek-yang-kami-kembangkan"
		);
	});
});

describe("extractHeadingsFromMdx", () => {
	it("extracts h2 and h3 headings and skips fenced code blocks", () => {
		const mdx = `
# Page Title

## Siapa Kami?
Some intro text.

\`\`\`ts
## Not A Heading
### Also Not A Heading
\`\`\`

## Proyek Kami
### 1. Ceriaku
### 2. A Voice for You
`;
		expect(extractHeadingsFromMdx(mdx)).toEqual([
			{ id: "siapa-kami", text: "Siapa Kami?", level: 2 },
			{ id: "proyek-kami", text: "Proyek Kami", level: 2 },
			{ id: "1-ceriaku", text: "1. Ceriaku", level: 3 },
			{ id: "2-a-voice-for-you", text: "2. A Voice for You", level: 3 },
		]);
	});
});
