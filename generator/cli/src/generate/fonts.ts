import type { FontId } from "../schema.js";

interface FontImportSpec {
  /** Export name from "next/font/google" */
  importName: string;
  /** Non-variable fonts must pass an explicit `weight` array to next/font */
  weights?: string;
}

export const FONT_IMPORTS: Record<FontId, FontImportSpec> = {
  inter: { importName: "Inter" },
  poppins: { importName: "Poppins", weights: '["400", "500", "600", "700"]' },
  "playfair-display": { importName: "Playfair_Display" },
  merriweather: { importName: "Merriweather", weights: '["400", "700"]' },
  "space-grotesk": { importName: "Space_Grotesk" },
};
