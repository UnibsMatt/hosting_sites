import type { BusinessConfig } from "../schema.js";

/**
 * Generic, category-agnostic placeholder content so a freshly generated
 * site never renders an empty section. The business owner is expected to
 * replace these values in content/site.config.ts — see the generated
 * README's "Customize your content" section.
 */
export function buildPlaceholderContent(config: BusinessConfig) {
  const { businessName } = config;

  return {
    services: [
      { title: "Service One", description: `A short description of what ${businessName} offers.`, icon: "Sparkles" },
      { title: "Service Two", description: "Explain the value and outcome for the customer.", icon: "ShieldCheck" },
      { title: "Service Three", description: "Highlight anything that differentiates you.", icon: "Clock" },
    ],
    gallery: [
      { src: "/images/gallery-1.svg", alt: `${businessName} photo 1` },
      { src: "/images/gallery-2.svg", alt: `${businessName} photo 2` },
      { src: "/images/gallery-3.svg", alt: `${businessName} photo 3` },
    ],
    products: [
      { name: "Product One", description: "Short product description.", price: "$19" },
      { name: "Product Two", description: "Short product description.", price: "$29" },
      { name: "Product Three", description: "Short product description.", price: "$39" },
    ],
    pricing: [
      { name: "Starter", price: "$29", period: "/mo", features: ["Feature A", "Feature B"], highlighted: false },
      { name: "Pro", price: "$59", period: "/mo", features: ["Everything in Starter", "Feature C", "Feature D"], highlighted: true },
      { name: "Business", price: "$99", period: "/mo", features: ["Everything in Pro", "Feature E"], highlighted: false },
    ],
    portfolio: [
      { title: "Project One", image: "/images/portfolio-1.svg", description: "A brief case study summary." },
      { title: "Project Two", image: "/images/portfolio-2.svg", description: "A brief case study summary." },
    ],
    testimonials: [
      { author: "Jamie R.", role: "Customer", quote: `${businessName} exceeded our expectations from start to finish.`, rating: 5 },
      { author: "Alex P.", role: "Customer", quote: "Professional, responsive, and great results.", rating: 5 },
    ],
    team: [
      { name: "Team Member", role: "Founder", photo: "/images/team-1.svg" },
      { name: "Team Member", role: "Lead", photo: "/images/team-2.svg" },
    ],
    faq: [
      { question: "How do I get started?", answer: `Reach out to ${businessName} using the contact details below.` },
      { question: "What areas do you serve?", answer: "Update this answer with your service area." },
      { question: "What are your opening hours?", answer: "See the opening hours section above." },
    ],
    blog: [
      { title: "Welcome to our new website", excerpt: "Short excerpt introducing the post.", slug: "welcome", date: "2025-01-01" },
      { title: "Another update", excerpt: "Short excerpt introducing the post.", slug: "another-update", date: "2025-02-01" },
    ],
  };
}
