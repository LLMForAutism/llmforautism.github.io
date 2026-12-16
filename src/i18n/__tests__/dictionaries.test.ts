import { describe, expect, it } from "vitest";
import { id } from "@/i18n/dictionaries/id";
import { en } from "@/i18n/dictionaries/en";

function collectLeafValues(
	obj: unknown,
	prefix = ""
): Array<{ path: string; value: unknown }> {
	if (Array.isArray(obj)) {
		return obj.flatMap((item, index) =>
			collectLeafValues(item, `${prefix}[${index}]`)
		);
	}
	if (obj !== null && typeof obj === "object") {
		return Object.entries(obj).flatMap(([key, val]) =>
			collectLeafValues(val, prefix ? `${prefix}.${key}` : key)
		);
	}
	return [{ path: prefix, value: obj }];
}

describe("i18n dictionaries", () => {
	it("has identical leaf keys and non-empty string values for id and en", () => {
		const idLeaves = collectLeafValues(id);
		const enLeaves = collectLeafValues(en);

		expect(enLeaves.map((l) => l.path)).toEqual(idLeaves.map((l) => l.path));

		for (const leaf of [...idLeaves, ...enLeaves]) {
			if (typeof leaf.value === "string") {
				expect(leaf.value.trim().length, leaf.path).toBeGreaterThan(0);
			}
		}
	});
});
