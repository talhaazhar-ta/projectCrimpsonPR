// Proof content: case studies, testimonials and team. Edit copy here, not in components.
// Everything in this file must be real and verified. While a list is empty, its section is not rendered anywhere.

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
