import { hexToHsl, hslString, withLightness } from "./colorUtils.js";

/**
 * Renders app/globals.css with the customer's colors baked in as CSS
 * variables (light + dark). This is a one-time bake, by design — the spec
 * calls for "no Tailwind modifications after generation", so all
 * customization happens through these variables, never through editing
 * Tailwind's config after the project is created (Tailwind v4 has no JS
 * config file at all; @theme in CSS *is* the config).
 */
export function renderGlobalsCss(primaryColor: string, accentColor: string): string {
  const primary = hexToHsl(primaryColor);
  const accent = hexToHsl(accentColor);

  return `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--foreground);
  --color-border: var(--border);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-primary: var(--primary);
  --color-primary-hover: var(--primary-hover);
  --color-primary-foreground: var(--primary-foreground);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-foreground: var(--accent-foreground);
  --font-sans: var(--font-sans);
}

:root {
  --background: hsl(0 0% 100%);
  --foreground: hsl(222 47% 11%);
  --card: hsl(0 0% 100%);
  --border: hsl(214 32% 91%);
  --muted: hsl(210 20% 96%);
  --muted-foreground: hsl(215 16% 47%);

  --primary: ${hslString(primary)};
  --primary-hover: ${hslString(withLightness(primary, Math.max(primary.l - 8, 0)))};
  --primary-foreground: ${hslString(withLightness(primary, primary.l > 60 ? 10 : 98))};

  --accent: ${hslString(accent)};
  --accent-hover: ${hslString(withLightness(accent, Math.max(accent.l - 8, 0)))};
  --accent-foreground: ${hslString(withLightness(accent, accent.l > 60 ? 10 : 98))};
}

.dark {
  --background: hsl(222 47% 8%);
  --foreground: hsl(210 20% 96%);
  --card: hsl(222 40% 11%);
  --border: hsl(217 25% 20%);
  --muted: hsl(217 25% 16%);
  --muted-foreground: hsl(215 16% 65%);

  --primary: ${hslString(withLightness(primary, Math.min(primary.l + 8, 90)))};
  --primary-hover: ${hslString(withLightness(primary, Math.min(primary.l + 16, 95)))};
  --primary-foreground: ${hslString(withLightness(primary, 10))};

  --accent: ${hslString(withLightness(accent, Math.min(accent.l + 8, 90)))};
  --accent-hover: ${hslString(withLightness(accent, Math.min(accent.l + 16, 95)))};
  --accent-foreground: ${hslString(withLightness(accent, 10))};
}

body {
  background: var(--background);
  color: var(--foreground);
}
`;
}
