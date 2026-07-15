import path from "node:path";
import type { BusinessConfig } from "../schema.js";
import { NEXT_APP_TEMPLATE } from "../paths.js";
import { renderEjsFile } from "./ejsRender.js";
import { writeFile } from "./copyTemplate.js";
import { deriveDeploymentValues } from "./deploymentValues.js";

export async function generateDockerFiles(config: BusinessConfig, destDir: string): Promise<void> {
  const values = deriveDeploymentValues(config);

  const dockerfile = await renderEjsFile(path.join(NEXT_APP_TEMPLATE, "Dockerfile.ejs"), values);
  writeFile(destDir, "Dockerfile", dockerfile);

  const compose = await renderEjsFile(path.join(NEXT_APP_TEMPLATE, "docker-compose.yml.ejs"), values);
  writeFile(destDir, "docker-compose.yml", compose);
}
