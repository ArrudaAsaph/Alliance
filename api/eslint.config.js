import js from "@eslint/js";
import tseslint from "typescript-eslint";
import sonarjs from "eslint-plugin-sonarjs";

export default tseslint.config(
	{
		ignores: ["dist/**", "node_modules/**", "coverage/**"],
	},
	js.configs.recommended,
	tseslint.configs.recommended,
	{
		files: ["src/**/*.ts"],
		languageOptions: {
			parserOptions: {
				projectService: true,
			},
		},
		plugins: {
			sonarjs,
		},
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_" },
			],
			"@typescript-eslint/no-deprecated": "error",
			"sonarjs/no-duplicate-string": "error",
			"sonarjs/void-use": "error",
			"sonarjs/different-types-comparison": "error",
			"sonarjs/super-linear-regex": "error",
		},
	},
);
