import { z } from "zod";

/**
 * Single source of truth for what a "business" is, from the CLI's point of
 * view. `content/types.ts` in the Next.js template mirrors the shapes here
 * (as plain TypeScript, no zod) so the generated project never depends on
 * this package at runtime — only the CLI imports zod.
 */

export const BUSINESS_CATEGORIES = [
  "restaurant",
  "cafe",
  "hotel",
  "dentist",
  "lawyer",
  "plumber",
  "electrician",
  "hair-salon",
  "consultant",
  "local-shop",
  "fitness-studio",
  "automotive",
  "real-estate",
  "medical-practice",
  "freelancer",
  "other",
] as const;

export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];

export const FONT_OPTIONS = [
  { id: "inter", label: "Inter (modern, neutral)" },
  { id: "poppins", label: "Poppins (friendly, rounded)" },
  { id: "playfair-display", label: "Playfair Display (elegant, editorial)" },
  { id: "merriweather", label: "Merriweather (classic, trustworthy)" },
  { id: "space-grotesk", label: "Space Grotesk (technical, sharp)" },
] as const;

export type FontId = (typeof FONT_OPTIONS)[number]["id"];

/**
 * Order here is also the render order on the generated homepage
 * (see generate/content.ts + the template's app/page.tsx).
 */
export const FEATURE_DEFINITIONS = [
  { key: "services", label: "Services", hint: "What you offer, as a list of cards" },
  { key: "gallery", label: "Gallery", hint: "Photo grid" },
  { key: "products", label: "Products", hint: "Simple product/menu catalog" },
  { key: "pricing", label: "Pricing", hint: "Plans / price list" },
  { key: "portfolio", label: "Portfolio", hint: "Case studies / past work" },
  { key: "testimonials", label: "Testimonials", hint: "Customer quotes" },
  { key: "team", label: "Team", hint: "Meet the team" },
  { key: "booking", label: "Booking section", hint: "Call-to-action for appointments/reservations" },
  { key: "faq", label: "FAQ", hint: "Frequently asked questions" },
  { key: "openingHours", label: "Opening hours", hint: "Weekly schedule table" },
  { key: "blog", label: "Blog", hint: "Recent posts list" },
  { key: "map", label: "Map", hint: "Embedded location map" },
  { key: "contactForm", label: "Contact form", hint: "Client-side validated contact form" },
  { key: "newsletter", label: "Newsletter", hint: "Email signup" },
] as const;

export type FeatureKey = (typeof FEATURE_DEFINITIONS)[number]["key"];

export const FEATURE_KEYS = FEATURE_DEFINITIONS.map((f) => f.key) as FeatureKey[];

const hexColor = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Must be a hex color like #1e3a8a");

const slugSchema = z
  .string()
  .min(2)
  .max(63)
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "Slug must be lowercase, alphanumeric, hyphen-separated (e.g. mario-pizzeria) — it becomes the folder name, Docker image name, and subdomain"
  );

const optionalUrl = z.string().url().optional().or(z.literal("").transform(() => undefined));

const dayHoursSchema = z.object({
  closed: z.boolean(),
  open: z.string(),
  close: z.string(),
});

export const openingHoursSchema = z.object({
  monday: dayHoursSchema,
  tuesday: dayHoursSchema,
  wednesday: dayHoursSchema,
  thursday: dayHoursSchema,
  friday: dayHoursSchema,
  saturday: dayHoursSchema,
  sunday: dayHoursSchema,
});

export type OpeningHours = z.infer<typeof openingHoursSchema>;

export const businessConfigSchema = z.object({
  businessName: z.string().min(2).max(80),
  slug: slugSchema,
  category: z.enum(BUSINESS_CATEGORIES),
  primaryColor: hexColor,
  accentColor: hexColor,
  font: z.enum(FONT_OPTIONS.map((f) => f.id) as [FontId, ...FontId[]]),
  description: z.string().min(10).max(300),
  phone: z.string().min(3),
  email: z.string().email(),
  address: z.string().min(3),
  website: optionalUrl,
  facebook: optionalUrl,
  instagram: optionalUrl,
  openingHours: openingHoursSchema,
  features: z.array(z.enum(FEATURE_KEYS as [FeatureKey, ...FeatureKey[]])),
});

export type BusinessConfig = z.infer<typeof businessConfigSchema>;

export function defaultOpeningHours(): OpeningHours {
  const weekday = { closed: false, open: "09:00", close: "18:00" };
  const weekend = { closed: true, open: "09:00", close: "13:00" };
  return {
    monday: weekday,
    tuesday: weekday,
    wednesday: weekday,
    thursday: weekday,
    friday: weekday,
    saturday: weekend,
    sunday: weekend,
  };
}
