import type { Locale } from "./config";
import { id, type Dictionary } from "./dictionaries/id";
import { en } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = {
	id,
	en,
};

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale] ?? dictionaries.id;
}
