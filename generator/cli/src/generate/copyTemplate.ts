import fs from "node:fs";
import path from "node:path";

/**
 * Copies the static Next.js template as-is. Files ending in `.ejs` are
 * skipped here — they carry per-customer values (Dockerfile, k8s manifests,
 * package.json, README) and are rendered explicitly by their own generate/*
 * module instead.
 */
export function copyStaticTemplate(srcDir: string, destDir: string): void {
  fs.cpSync(srcDir, destDir, {
    recursive: true,
    filter: (src) => !src.endsWith(".ejs"),
  });
}

export function copyFeatureComponent(featuresRoot: string, folder: string, component: string, destDir: string): void {
  const srcFile = path.join(featuresRoot, folder, `${component}.tsx`);
  const destFolder = path.join(destDir, "components", "sections", folder);
  fs.mkdirSync(destFolder, { recursive: true });
  fs.copyFileSync(srcFile, path.join(destFolder, `${component}.tsx`));
}

export function writeFile(destDir: string, relativePath: string, contents: string): void {
  const full = path.join(destDir, relativePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, contents, "utf-8");
}
