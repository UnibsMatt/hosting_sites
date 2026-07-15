import path from "node:path";
import type { BusinessConfig } from "../schema.js";
import { NEXT_APP_TEMPLATE } from "../paths.js";
import { renderEjsFile } from "./ejsRender.js";
import { writeFile } from "./copyTemplate.js";
import { deriveDeploymentValues } from "./deploymentValues.js";

export async function generateCustomerReadme(config: BusinessConfig, destDir: string): Promise<void> {
  const values = { ...deriveDeploymentValues(config), category: config.category };
  const rendered = await renderEjsFile(path.join(NEXT_APP_TEMPLATE, "README.md.ejs"), values);
  writeFile(destDir, "README.md", rendered);
}
