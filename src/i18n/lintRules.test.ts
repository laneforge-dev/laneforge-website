import path from "node:path";
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "../..");
const eslint = new ESLint({ cwd: root, overrideConfigFile: path.join(root, "eslint.config.js") });

async function messagesFor(code: string, file: string): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath: path.join(root, file) });
  return result.messages.map((message) => message.message);
}

describe("hardcoded text rule", () => {
  it("flags_jsx_text_in_features", async () => {
    expect(await messagesFor("export const A = () => <p>Save changes</p>;", "src/features/home/Sample.tsx")).toEqual([expect.stringContaining("Hardcoded UI text")]);
  });

  it("flags_text_attributes", async () => {
    const messages = await messagesFor('export const A = () => <img alt="Logo" title="Laneforge" aria-label="Close" placeholder="Name" />;', "src/components/Sample.tsx");
    expect(messages.filter((message) => message.includes("Hardcoded UI text"))).toHaveLength(4);
  });

  it("flags_jsx_text_in_astro_pages", async () => {
    expect(await messagesFor("---\n---\n<p>Save changes</p>\n", "src/pages/sample.astro")).toEqual([expect.stringContaining("Hardcoded UI text")]);
  });

  it("allows_translated_and_symbol_only_text", async () => {
    const code = 'import { t } from "@/i18n";\nexport const A = () => <p title={t("brand.name")}>{t("brand.name")} · 12</p>;';
    expect(await messagesFor(code, "src/features/home/Sample.tsx")).toEqual([]);
  });
});

describe("raw control rule", () => {
  it("flags_raw_buttons_outside_primitives", async () => {
    const messages = await messagesFor('export const A = () => <button type="button" />;', "src/features/home/Sample.tsx");
    expect(messages).toEqual([expect.stringContaining("shared button primitive")]);
  });

  it("allows_raw_buttons_in_primitives", async () => {
    expect(await messagesFor('export const A = () => <button type="button" />;', "src/components/ui/sample.tsx")).toEqual([]);
  });
});

describe("import boundaries", () => {
  it("flags_a_feature_importing_another_feature", async () => {
    const messages = await messagesFor('import { ReleasesPage } from "@/features/releases/ReleasesPage";\nexport const A = ReleasesPage;', "src/features/home/Sample.tsx");
    expect(messages).toEqual([expect.stringContaining("must not import another feature")]);
  });

  it("flags_components_importing_a_feature", async () => {
    const messages = await messagesFor('import { Hero } from "@/features/home/Hero";\nexport const A = Hero;', "src/components/Sample.tsx");
    expect(messages).toEqual([expect.stringContaining("must not import a feature")]);
  });

  it("allows_pages_to_compose_features", async () => {
    expect(await messagesFor('---\nimport { Hero } from "../features/home/Hero";\n---\n<Hero />\n', "src/pages/sample.astro")).toEqual([]);
  });
});
