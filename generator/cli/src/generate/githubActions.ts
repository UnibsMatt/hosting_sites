import path from "node:path";
import type { BusinessConfig } from "../schema.js";
import { GITHUB_TEMPLATES } from "../paths.js";
import { renderEjsFile } from "./ejsRender.js";
import { writeFile } from "./copyTemplate.js";
import { deriveDeploymentValues } from "./deploymentValues.js";

export async function generateGithubActions(config: BusinessConfig, destDir: string): Promise<void> {
  const values = deriveDeploymentValues(config);
  const rendered = await renderEjsFile(path.join(GITHUB_TEMPLATES, "ci-cd.yml.ejs"), values);
  writeFile(destDir, path.join(".github", "workflows", "ci-cd.yml"), rendered);
}
