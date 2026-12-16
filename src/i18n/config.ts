export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

export function isValidLocale(value: string): value is Locale {
	return locales.includes(value as Locale);
}

export function getLocaleHref(locale: Locale, path: string = "/"): string {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	if (cleanPath === "/") {
		return `/${locale}`;
	}
	return `/${locale}${cleanPath}`;
}
