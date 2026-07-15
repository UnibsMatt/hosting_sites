import type { FeatureKey } from "./schema.js";

/**
 * Maps each feature key to its PascalCase component name and the kebab-case
 * folder it lives in under `generator/features/`. This is the only place
 * that needs to change when a new feature module is added.
 */
export const FEATURE_COMPONENTS: Record<FeatureKey, { component: string; folder: string }> = {
  services: { component: "Services", folder: "services" },
  gallery: { component: "Gallery", folder: "gallery" },
  products: { component: "Products", folder: "products" },
  pricing: { component: "Pricing", folder: "pricing" },
  portfolio: { component: "Portfolio", folder: "portfolio" },
  testimonials: { component: "Testimonials", folder: "testimonials" },
  team: { component: "Team", folder: "team" },
  booking: { component: "Booking", folder: "booking" },
  faq: { component: "Faq", folder: "faq" },
  openingHours: { component: "OpeningHours", folder: "opening-hours" },
  blog: { component: "Blog", folder: "blog" },
  map: { component: "Map", folder: "map" },
  contactForm: { component: "ContactForm", folder: "contact" },
  newsletter: { component: "Newsletter", folder: "newsletter" },
};

export const CORE_COMPONENTS = {
  navbar: { component: "Navbar", folder: "navbar" },
  hero: { component: "Hero", folder: "hero" },
  footer: { component: "Footer", folder: "footer" },
} as const;
