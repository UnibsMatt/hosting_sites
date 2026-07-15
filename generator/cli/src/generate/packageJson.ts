import path from "node:path";
import type { BusinessConfig } from "../schema.js";
import { NEXT_APP_TEMPLATE } from "../paths.js";
import { renderEjsFile } from "./ejsRender.js";
import { writeFile } from "./copyTemplate.js";

export async function generatePackageJson(config: BusinessConfig, destDir: string): Promise<void> {
  const rendered = await renderEjsFile(path.join(NEXT_APP_TEMPLATE, "package.json.ejs"), {
    slug: config.slug,
    businessName: config.businessName,
  });
  writeFile(destDir, "package.json", rendered);
}
