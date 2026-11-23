// Proof content: case studies, testimonials and team. Edit copy here, not in components.
// Everything in this file must be real and verified. While a list is empty, its section is not rendered anywhere.

import { asset } from "@/lib/asset";

export const workCategories = ["PR", "Influencer", "Personal branding", "AI", "Social", "Media", "Podcast", "Performance"] as const;
export type WorkCategory = (typeof workCategories)[number];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  category: WorkCategory;
  objective: string;
  strategy: string;
  execution: string;
  media?: string;
  social?: string;
  influencers?: string;
  /** Verified client data only. */
  results: string[];
  img?: string;
  imgAlt?: string;
  /** Slugs from crimson-services.ts, so the case shows on those service pages. */
  services?: string[];
};

// TODO(client): supply verified case studies.
export const caseStudies: CaseStudy[] = [];

export type Testimonial = {
  quote: string;
  name: string;
  position: string;
  company: string;
  photo?: string;
};

// TODO(client): supply real testimonials. No immigration approval claims unless legally appropriate and verifiable.
export const testimonials: Testimonial[] = [];

export type TeamMember = {
  name: string;
  role: string;
  specialization: string;
  bio: string;
  photo?: string;
  linkedin?: string;
};

// TODO(client): supply team members with real photographs.
export const team: TeamMember[] = [];

export type Client = {
  name: string;
  /** Company name, when the client is listed with one. */
  company?: string;
  work: string;
  logo?: string;
};

// From the client's "Crimson_PR_Client_List" document (latest version: 12 clients, 6 logos).
// A client who also has an Insights profile must not have `independent: true` in crimson-founders.ts.
export const clients: Client[] = [
  { name: "Abdul Rashid", company: "Luxury Bookings", work: "Luxury Bookings FZE (UAE) & Luxury Bookings USA LLC. Luxury hospitality.", logo: asset("/assets/img/crimson/clients/luxury-bookings.webp") },
  { name: "Usman Tariq", company: "DentalAssist.ai", work: "AI patient communication for dental practices.", logo: asset("/assets/img/crimson/clients/dentalassist.webp") },
  { name: "Sultan Saber Shad", company: "Boston Industries", work: "Custom apparel manufacturer, Sialkot.", logo: asset("/assets/img/crimson/clients/boston-industries.webp") },
  { name: "Zeeshan Sikander", company: "Zenkoders", work: "Software, mobile app and AI development.", logo: asset("/assets/img/crimson/clients/zenkoders.webp") },
  { name: "Muhammad Nabeel Shamim", company: "DigiReps", work: "Remote workforce and talent solutions (New York). Also Prodigy Solutions.", logo: asset("/assets/img/crimson/clients/digireps.webp") },
  { name: "Muhammad Jahanzeb", company: "Prismdrill", work: "Marketplace management agency (Temu, eBay, Walmart, TikTok Shop).", logo: asset("/assets/img/crimson/clients/prismdrill.webp") },
  { name: "Muhammad Haseeb Jameel", work: "Senior project manager, power infrastructure & EPC" },
  { name: "Owais Wali", work: "Talent acquisition professional" },
  { name: "Tauseef Malik", work: "Senior finance leader, chartered management accountant" },
  { name: "Mohammad Usama Anwer", work: "Marketplace & eCommerce operator" },
  { name: "Burhan Rasool", work: "GovTech expert, World Bank consultant, KPITB Board member" },
  { name: "Haris Ali Shamsi", work: "Sales trainer and consultant" },
];

export const workClients = {
  kicker: "Our clients",
  title: "Founders, companies and leaders we work with",
};

export const workHero = {
  kicker: "Our work",
  title: "Work that gets seen.",
  lead: "Campaigns across PR, media, creators, personal branding and digital. We only publish results our clients have verified.",
};

export const workPress = {
  kicker: "In the media",
  title: "Client features",
  text: "Founders, executives and specialists we have worked with, featured in the press.",
};

export const workCta = {
  kicker: "Your campaign next",
  title: "Have something worth talking about?",
  text: "Tell us what you're building, launching or trying to make visible.",
};
