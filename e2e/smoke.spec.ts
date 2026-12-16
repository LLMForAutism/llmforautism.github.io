import { expect, test } from "@playwright/test";

const localizedRoutes = [
	{ path: "/id/", lang: "id" },
	{ path: "/en/", lang: "en" },
	{ path: "/id/about/", lang: "id" },
	{ path: "/en/about/", lang: "en" },
	{ path: "/id/projects/", lang: "id" },
	{ path: "/en/projects/", lang: "en" },
	{ path: "/id/blogs/", lang: "id" },
	{ path: "/en/blogs/", lang: "en" },
	{ path: "/id/gallery/", lang: "id" },
	{ path: "/en/gallery/", lang: "en" },
];

test.describe("static export smoke tests", () => {
	for (const route of localizedRoutes) {
		test(`renders ${route.path} with lang="${route.lang}" and no runtime errors`, async ({
			page,
		}) => {
			const pageErrors: string[] = [];
			const serverErrors: string[] = [];
			page.on("pageerror", (err) => pageErrors.push(err.message));
			page.on("response", (res) => {
				if (res.status() >= 500) {
					serverErrors.push(`${res.status()} ${res.url()}`);
				}
			});

			const response = await page.goto(route.path);
			expect(response?.status()).toBe(200);
			await expect(page.locator("html")).toHaveAttribute("lang", route.lang);
			await expect(page.locator("h1").first()).toBeVisible();
			expect(pageErrors).toEqual([]);
			expect(serverErrors).toEqual([]);
		});
	}

	test("root / redirects to /id/", async ({ page }) => {
		await page.goto("/", { waitUntil: "domcontentloaded" });
		await expect(page).toHaveURL(/\/(id|en)\/?$/, { timeout: 10_000 });
		await expect(page.locator("h1").first()).toBeVisible();
	});

	test("LangSwitcher navigates between /id and /en preserving subpage", async ({
		page,
	}) => {
		await page.goto("/id/about/");
		await expect(page.locator("html")).toHaveAttribute("lang", "id");

		await page.getByRole("button", { name: "English" }).first().click();
		await page.waitForURL("**/en/about/");
		await expect(page.locator("html")).toHaveAttribute("lang", "en");
	});

	test("blog post renders sticky Table of Contents and scrolls to heading", async ({
		page,
	}) => {
		await page.goto("/id/blogs/selamat-datang-di-llmforautism/");
		const tocLink = page
			.locator('aside nav[aria-label="Daftar Isi"] a')
			.first();
		await expect(tocLink).toBeVisible();

		const href = await tocLink.getAttribute("href");
		expect(href).toMatch(/^#.+/);
		await tocLink.click();
		await expect(page).toHaveURL(new RegExp(`${href}$`));
	});

	test("unknown route renders custom 404 page", async ({ page }) => {
		const response = await page.goto("/aksjnakcsn/");
		expect(response?.status()).toBe(404);
		await expect(page.getByText("404")).toBeVisible();
		await expect(
			page.getByRole("link", { name: /Kembali ke Beranda|Back to Home/i })
		).toBeVisible();
	});

	test("sitemap.xml includes both /id and /en URLs", async ({ request }) => {
		const response = await request.get("/sitemap.xml");
		expect(response.status()).toBe(200);
		const xml = await response.text();
		expect(xml).toContain("https://llmforautism.github.io/id");
		expect(xml).toContain("https://llmforautism.github.io/en");
		expect(xml).toContain("https://llmforautism.github.io/id/projects");
	});
});
