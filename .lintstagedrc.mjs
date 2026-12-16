import path from "node:path";

const buildEslintCommand = (filenames) =>
	`eslint --fix ${filenames
		.map((f) => path.relative(process.cwd(), f))
		.join(" ")}`;

const config = {
	"*.{js,jsx,mjs,cjs,ts,tsx}": [buildEslintCommand, "prettier --write"],
	"*.{json,md,mdx,css,html,yml,yaml}": ["prettier --write"],
};

export default config;
