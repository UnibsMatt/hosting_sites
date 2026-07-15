import fs from "node:fs";
import { execFileSync } from "node:child_process";
import type { BusinessConfig } from "../schema.js";
import { customerDir, NEXT_APP_TEMPLATE } from "../paths.js";
import { copyStaticTemplate, writeFile } from "./copyTemplate.js";
import { copySelectedFeatures } from "./features.js";
import { renderSiteConfigTs } from "./siteConfig.js";
import { renderPageTsx } from "./page.js";
import { renderLayoutTsx } from "./layout.js";
import { renderGlobalsCss } from "./theme.js";
import { generateDockerFiles } from "./docker.js";
import { generateKubernetesManifests } from "./kubernetes.js";
import { generateGithubActions } from "./githubActions.js";
import { generatePackageJson } from "./packageJson.js";
import { generateCustomerReadme } from "./readme.js";

export interface GenerateOptions {
  skipInstall?: boolean;
  skipGit?: boolean;
}

export interface StepReporter {
  start(message: string): void;
  succeed(message: string): void;
  fail(message: string): void;
}

export async function generateProject(
  config: BusinessConfig,
  reporter: StepReporter,
  options: GenerateOptions = {}
): Promise<string> {
  const destDir = customerDir(config.slug);

  if (fs.existsSync(destDir)) {
    throw new Error(`customers/${config.slug} already exists — choose a different slug or remove it first.`);
  }

  reporter.start("Creating project…");
  fs.mkdirSync(destDir, { recursive: true });
  reporter.succeed("Creating project…");

  reporter.start("Copying template…");
  copyStaticTemplate(NEXT_APP_TEMPLATE, destDir);
  copySelectedFeatures(config.features, destDir);
  writeFile(destDir, "content/site.config.ts", renderSiteConfigTs(config));
  writeFile(destDir, "app/page.tsx", renderPageTsx(config.features));
  writeFile(destDir, "app/layout.tsx", renderLayoutTsx(config.font));
  writeFile(destDir, "app/globals.css", renderGlobalsCss(config.primaryColor, config.accentColor));
  await generatePackageJson(config, destDir);
  reporter.succeed("Copying template…");

  reporter.start("Generating Dockerfile…");
  await generateDockerFiles(config, destDir);
  reporter.succeed("Generating Dockerfile…");

  reporter.start("Generating Kubernetes manifests…");
  await generateKubernetesManifests(config, destDir);
  reporter.succeed("Generating Kubernetes manifests…");

  reporter.start("Generating GitHub Actions workflow…");
  await generateGithubActions(config, destDir);
  reporter.succeed("Generating GitHub Actions workflow…");

  reporter.start("Creating README…");
  await generateCustomerReadme(config, destDir);
  reporter.succeed("Creating README…");

  if (!options.skipGit) {
    reporter.start("Initializing git repository…");
    try {
      execFileSync("git", ["init", "-q"], { cwd: destDir, stdio: "ignore" });
    } catch {
      // git not available — non-fatal, the project is still complete.
    }
    reporter.succeed("Initializing git repository…");
  }

  if (!options.skipInstall) {
    reporter.start("Installing dependencies…");
    try {
      execFileSync("pnpm", ["install"], { cwd: destDir, stdio: "ignore" });
      reporter.succeed("Installing dependencies…");
    } catch {
      reporter.fail("Installing dependencies… (skipped — run `pnpm install` manually inside the project)");
    }
  }

  return destDir;
}
