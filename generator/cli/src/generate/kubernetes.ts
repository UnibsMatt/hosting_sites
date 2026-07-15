import path from "node:path";
import type { BusinessConfig } from "../schema.js";
import { KUBERNETES_TEMPLATES } from "../paths.js";
import { renderEjsFile } from "./ejsRender.js";
import { writeFile } from "./copyTemplate.js";
import { deriveDeploymentValues } from "./deploymentValues.js";

const MANIFESTS = ["deployment", "service", "ingress", "configmap"] as const;

export async function generateKubernetesManifests(config: BusinessConfig, destDir: string): Promise<void> {
  const values = deriveDeploymentValues(config);

  for (const name of MANIFESTS) {
    const templatePath = path.join(KUBERNETES_TEMPLATES, `${name}.yaml.ejs`);
    const rendered = await renderEjsFile(templatePath, values);
    writeFile(destDir, path.join("deployment", `${name}.yaml`), rendered);
  }
}
