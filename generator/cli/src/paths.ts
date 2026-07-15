import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// generator/cli/src -> generator/cli -> generator
export const GENERATOR_ROOT = path.resolve(__dirname, "..", "..");
// generator -> repo root
export const REPO_ROOT = path.resolve(GENERATOR_ROOT, "..");

export const NEXT_APP_TEMPLATE = path.join(GENERATOR_ROOT, "templates", "next-app");
export const FEATURES_ROOT = path.join(GENERATOR_ROOT, "features");
export const KUBERNETES_TEMPLATES = path.join(GENERATOR_ROOT, "kubernetes");
export const GITHUB_TEMPLATES = path.join(GENERATOR_ROOT, "github");
export const CUSTOMERS_ROOT = path.join(REPO_ROOT, "customers");

export function customerDir(slug: string): string {
  return path.join(CUSTOMERS_ROOT, slug);
}
