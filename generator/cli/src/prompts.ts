import * as p from "@clack/prompts";
import {
  BUSINESS_CATEGORIES,
  FEATURE_DEFINITIONS,
  FONT_OPTIONS,
  defaultOpeningHours,
  type BusinessConfig,
  type OpeningHours,
} from "./schema.js";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cancelIfRequested<T>(value: T | symbol): T {
  if (p.isCancel(value)) {
    p.cancel("Cancelled — no files were written.");
    process.exit(0);
  }
  return value;
}

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

async function promptOpeningHours(): Promise<OpeningHours> {
  const useDefaults = cancelIfRequested(
    await p.confirm({
      message: "Use standard hours (Mon–Fri 09:00–18:00, weekends closed) and edit later?",
      initialValue: true,
    })
  );

  const hours = defaultOpeningHours();
  if (useDefaults) return hours;

  for (const day of DAYS) {
    const closed = cancelIfRequested(
      await p.confirm({ message: `Closed on ${day}?`, initialValue: hours[day].closed })
    );
    if (closed) {
      hours[day] = { closed: true, open: hours[day].open, close: hours[day].close };
      continue;
    }
    const open = cancelIfRequested(
      await p.text({ message: `${day}: opening time`, initialValue: hours[day].open })
    );
    const close = cancelIfRequested(
      await p.text({ message: `${day}: closing time`, initialValue: hours[day].close })
    );
    hours[day] = { closed: false, open, close };
  }
  return hours;
}

export async function runPrompts(): Promise<BusinessConfig> {
  p.intro("Business Website Generator");

  const businessName = cancelIfRequested(
    await p.text({
      message: "Business name",
      placeholder: "Mario's Pizzeria",
      validate: (v) => ((v ?? "").trim().length < 2 ? "Too short" : undefined),
    })
  );

  const suggestedSlug = slugify(businessName);
  const slug = cancelIfRequested(
    await p.text({
      message: "Slug (folder name, Docker image, subdomain)",
      initialValue: suggestedSlug,
      validate: (v) =>
        /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v ?? "") ? undefined : "Lowercase letters, numbers, hyphens only",
    })
  );

  const category = cancelIfRequested(
    await p.select({
      message: "Business category",
      options: BUSINESS_CATEGORIES.map((c) => ({ value: c, label: c })),
    })
  );

  const primaryColor = cancelIfRequested(
    await p.text({
      message: "Primary color (hex)",
      initialValue: "#1e3a8a",
      validate: (v) => (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v ?? "") ? undefined : "Must be hex, e.g. #1e3a8a"),
    })
  );

  const accentColor = cancelIfRequested(
    await p.text({
      message: "Accent color (hex)",
      initialValue: "#f97316",
      validate: (v) => (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v ?? "") ? undefined : "Must be hex, e.g. #f97316"),
    })
  );

  const font = cancelIfRequested(
    await p.select({
      message: "Font",
      options: FONT_OPTIONS.map((f) => ({ value: f.id, label: f.label })),
    })
  );

  const description = cancelIfRequested(
    await p.text({
      message: "Short business description (used in hero + SEO metadata)",
      placeholder: "Authentic wood-fired pizza in the heart of downtown.",
      validate: (v) => ((v ?? "").trim().length < 10 ? "At least 10 characters" : undefined),
    })
  );

  const phone = cancelIfRequested(await p.text({ message: "Phone", placeholder: "+1 555 010 2020" }));
  const email = cancelIfRequested(
    await p.text({
      message: "Email",
      placeholder: "hello@business.com",
      validate: (v) => (/.+@.+\..+/.test(v ?? "") ? undefined : "Must be a valid email"),
    })
  );
  const address = cancelIfRequested(await p.text({ message: "Address", placeholder: "123 Main St, Springfield" }));
  const website = cancelIfRequested(await p.text({ message: "Website (optional)", defaultValue: "" }));
  const facebook = cancelIfRequested(await p.text({ message: "Facebook URL (optional)", defaultValue: "" }));
  const instagram = cancelIfRequested(await p.text({ message: "Instagram URL (optional)", defaultValue: "" }));

  const openingHours = await promptOpeningHours();

  const features = cancelIfRequested(
    await p.multiselect({
      message: "Features to include (all selected by default — deselect what you don't need)",
      options: FEATURE_DEFINITIONS.map((f) => ({ value: f.key, label: f.label, hint: f.hint })),
      initialValues: FEATURE_DEFINITIONS.map((f) => f.key),
      required: false,
    })
  );

  p.outro("Configuration complete — generating project…");

  return {
    businessName,
    slug,
    category,
    primaryColor,
    accentColor,
    font,
    description,
    phone,
    email,
    address,
    website: website || undefined,
    facebook: facebook || undefined,
    instagram: instagram || undefined,
    openingHours,
    features,
  };
}
