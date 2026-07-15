import { FEATURE_KEYS, type BusinessConfig, type FeatureKey } from "../schema.js";
import { buildPlaceholderContent } from "./content.js";

function featureFlags(selected: FeatureKey[]): Record<FeatureKey, boolean> {
  const set = new Set(selected);
  return Object.fromEntries(FEATURE_KEYS.map((k) => [k, set.has(k)])) as Record<FeatureKey, boolean>;
}

/**
 * Serializes the validated CLI config into a plain TypeScript module that
 * ships inside the generated project, typed against `SiteConfig` (from the
 * template's own content/types.ts) so the generated app is fully type-safe
 * without ever importing from this generator package.
 *
 * Uses an explicit `: SiteConfig` annotation rather than `satisfies`: when
 * an optional field (website/facebook/instagram) is left blank, JSON.stringify
 * drops that key entirely, and `satisfies` would keep the const's inferred
 * type narrowed to whatever keys happen to be present in the literal —
 * causing components that read e.g. `contact.facebook` to fail to compile
 * whenever a customer omits it. The explicit annotation widens the const to
 * the full `SiteConfig` shape instead, where every optional field is always
 * a valid (if `undefined`) property.
 */
export function renderSiteConfigTs(config: BusinessConfig): string {
  const content = buildPlaceholderContent(config);
  const flags = featureFlags(config.features);

  const includedContent: Record<string, unknown> = {};
  if (flags.services) includedContent.services = content.services;
  if (flags.gallery) includedContent.gallery = content.gallery;
  if (flags.products) includedContent.products = content.products;
  if (flags.pricing) includedContent.pricing = content.pricing;
  if (flags.portfolio) includedContent.portfolio = content.portfolio;
  if (flags.testimonials) includedContent.testimonials = content.testimonials;
  if (flags.team) includedContent.team = content.team;
  if (flags.faq) includedContent.faq = content.faq;
  if (flags.blog) includedContent.blog = content.blog;

  const body = {
    businessName: config.businessName,
    slug: config.slug,
    category: config.category,
    description: config.description,
    theme: {
      primaryColor: config.primaryColor,
      accentColor: config.accentColor,
      font: config.font,
    },
    contact: {
      phone: config.phone,
      email: config.email,
      address: config.address,
      website: config.website,
      facebook: config.facebook,
      instagram: config.instagram,
    },
    openingHours: config.openingHours,
    features: flags,
    content: includedContent,
  };

  return `// This file is generated once at project creation time.
// Edit it directly — the generator never reads this project again.
import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = ${JSON.stringify(body, null, 2)};
`;
}
