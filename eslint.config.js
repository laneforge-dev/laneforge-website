import astro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tseslint from "typescript-eslint";
import { boundariesPlugin } from "./eslint/importBoundaries.js";

const rawControls = ["button", "input", "select", "textarea"];

const rawControlRules = rawControls.map((name) => ({
  selector: `JSXOpeningElement[name.name='${name}']`,
  message: `Use the shared ${name} primitive from @/components instead of a raw <${name}>.`,
}));

const hardcodedTextRules = [
  {
    selector: "JSXText[value=/[A-Za-z]{2}/]",
    message: "Hardcoded UI text. Use t() from @/i18n.",
  },
  {
    selector: "JSXAttribute[name.name=/^(placeholder|title|aria-label|alt)$/] > Literal",
    message: "Hardcoded UI text in an attribute. Use t() from @/i18n.",
  },
];

const languageOptions = { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } };
const primitivesFolder = "src/components/ui";
const notChecked = ["**/*.test.tsx", "**/*.stories.tsx", "**/stories/**"];

export default [
  { ignores: ["dist/**", "storybook-static/**", "src/design/**", ".astro/**", "node_modules/**"] },
  ...astro.configs.recommended,
  {
    files: ["src/**/*.tsx"],
    languageOptions,
    ...jsxA11y.flatConfigs.recommended,
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions,
    plugins: { boundaries: boundariesPlugin },
    rules: { "boundaries/import-boundaries": "error" },
  },
  {
    files: ["src/**/*.astro"],
    plugins: { boundaries: boundariesPlugin },
    rules: {
      "boundaries/import-boundaries": "error",
      "no-restricted-syntax": ["error", ...rawControlRules, ...hardcodedTextRules],
    },
  },
  {
    files: ["src/features/**/*.tsx", "src/components/**/*.tsx"],
    ignores: [...notChecked, `${primitivesFolder}/**`],
    languageOptions,
    rules: { "no-restricted-syntax": ["error", ...rawControlRules, ...hardcodedTextRules] },
  },
  {
    files: [`${primitivesFolder}/**/*.tsx`],
    ignores: notChecked,
    languageOptions,
    rules: { "no-restricted-syntax": ["error", ...hardcodedTextRules] },
  },
];
