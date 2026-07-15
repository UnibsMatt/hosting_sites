/**
 * Shape of content/site.config.ts. This file has no dependency on the
 * generator — it's a plain, hand-editable contract for this project only.
 */

export type BusinessCategory =
  | "restaurant"
  | "cafe"
  | "hotel"
  | "dentist"
  | "lawyer"
  | "plumber"
  | "electrician"
  | "hair-salon"
  | "consultant"
  | "local-shop"
  | "fitness-studio"
  | "automotive"
  | "real-estate"
  | "medical-practice"
  | "freelancer"
  | "other";

export interface DayHours {
  closed: boolean;
  open: string;
  close: string;
}

export interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

export interface Testimonial {
  author: string;
  role?: string;
  quote: string;
  rating?: number;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
}

export interface ProductItem {
  name: string;
  description: string;
  price?: string;
  image?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PortfolioItem {
  title: string;
  image: string;
  description?: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
}

export interface SiteFeatureFlags {
  services: boolean;
  gallery: boolean;
  products: boolean;
  pricing: boolean;
  portfolio: boolean;
  testimonials: boolean;
  team: boolean;
  booking: boolean;
  faq: boolean;
  openingHours: boolean;
  blog: boolean;
  map: boolean;
  contactForm: boolean;
  newsletter: boolean;
}

export interface SiteConfig {
  businessName: string;
  slug: string;
  category: BusinessCategory;
  description: string;
  theme: {
    primaryColor: string;
    accentColor: string;
    font: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    website?: string;
    facebook?: string;
    instagram?: string;
  };
  openingHours: OpeningHours;
  features: SiteFeatureFlags;
  content: {
    services?: ServiceItem[];
    gallery?: GalleryItem[];
    products?: ProductItem[];
    pricing?: PricingPlan[];
    portfolio?: PortfolioItem[];
    testimonials?: Testimonial[];
    team?: TeamMember[];
    faq?: FaqItem[];
    blog?: BlogPost[];
  };
}
