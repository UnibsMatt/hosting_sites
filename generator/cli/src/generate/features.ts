import type { FeatureKey } from "../schema.js";
import { CORE_COMPONENTS, FEATURE_COMPONENTS } from "../componentRegistry.js";
import { FEATURES_ROOT } from "../paths.js";
import { copyFeatureComponent } from "./copyTemplate.js";

/** Copies Navbar/Hero/Footer (always present) plus every selected optional feature. */
export function copySelectedFeatures(selected: FeatureKey[], destDir: string): void {
  for (const core of Object.values(CORE_COMPONENTS)) {
    copyFeatureComponent(FEATURES_ROOT, core.folder, core.component, destDir);
  }
  for (const key of selected) {
    const { folder, component } = FEATURE_COMPONENTS[key];
    copyFeatureComponent(FEATURES_ROOT, folder, component, destDir);
  }
}
