import { FEATURE_DEFINITIONS, type FeatureKey } from "../schema.js";
import { FEATURE_COMPONENTS } from "../componentRegistry.js";

/**
 * Builds a real app/page.tsx that imports and renders ONLY the selected
 * feature components, in the canonical order defined by FEATURE_DEFINITIONS.
 * This is generated as a TS string (not an EJS template) because it's much
 * easier to keep valid, formattable TSX this way than to fight template
 * delimiters inside JSX.
 */
export function renderPageTsx(selected: FeatureKey[]): string {
  const ordered = FEATURE_DEFINITIONS.map((f) => f.key).filter((key) => selected.includes(key));

  const imports = ordered
    .map((key) => {
      const { component, folder } = FEATURE_COMPONENTS[key];
      return `import { ${component} } from "@/components/sections/${folder}/${component}";`;
    })
    .join("\n");

  const jsx = ordered
    .map((key) => {
      const { component } = FEATURE_COMPONENTS[key];
      return `      <${component} />`;
    })
    .join("\n");

  return `import { Hero } from "@/components/sections/hero/Hero";
${imports}

export default function Home() {
  return (
    <main>
      <Hero />
${jsx}
    </main>
  );
}
`;
}
