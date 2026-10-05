// Content for /who-we-help and the "Who we work with" block on the home page. Edit copy here, not in components.
// The six home cards come from the rebrand brief. The longer texts and the service picks were written for the site.
// TODO(client): review the audience texts.

export type Audience = {
  id: string;
  title: string;
  /** One line, used on cards. */
  line: string;
  text: string;
  /** Slugs from crimson-services.ts. */
  services: string[];
};

export const audiences: Audience[] = [
  {
    id: "founders",
    title: "Founders & Entrepreneurs",
    line: "Build authority around the person building the company.",
    text: "Investors, customers and future hires look up the founder before they look at the product. We build the profile they find: media features, a clear LinkedIn presence and a story told consistently.",
    services: ["personal-branding", "pr-agency", "linkedin-optimization"],
  },
  {
    id: "startups",
    title: "Startups",
    line: "Create visibility from launch to scale.",
    text: "From the first announcement to the next funding round, we plan the launches, coverage and content that put a young company in front of the right audience.",
    services: ["pr-agency", "social-media-marketing", "performance-marketing"],
  },
  {
    id: "executives",
    title: "CEOs & Executives",
    line: "Turn expertise into influence.",
    text: "Senior leaders carry the reputation of the company. We turn their experience into interviews, thought leadership and a LinkedIn presence that reflects their role.",
    services: ["linkedin-optimization", "personal-branding", "reputation-management"],
  },
  {
    id: "creators",
    title: "Influencers & Creators",
    line: "Grow influence and commercial opportunities.",
    text: "For creators who want to be seen as a business. We support media coverage, brand partnerships and the content that grows an audience beyond one platform.",
    services: ["influencer-marketing", "content-production", "pr-agency"],
  },
  {
    id: "technology",
    title: "Technology & AI Companies",
    line: "Make complex innovation understandable and visible.",
    text: "Technical products need a story that journalists, buyers and investors can follow. We build it, and take it to technology media, podcasts and LinkedIn.",
    services: ["ai-pr", "podcast-production", "linkedin-optimization"],
  },
  {
    id: "professional-services",
    title: "Professional Services",
    line: "Be the firm people already know when they need one.",
    text: "Consultancies, agencies and advisory firms are chosen on trust. We make the expertise of your people visible through media, content and a consistent reputation.",
    services: ["pr-agency", "reputation-management", "content-production"],
  },
  {
    id: "international",
    title: "International Businesses",
    line: "Enter new markets with a story that travels.",
    text: "Entering a new market means introducing yourself again. We adapt the story for each region and place it with media and creators the local audience trusts.",
    services: ["pr-agency", "influencer-marketing", "social-media-marketing"],
  },
  {
    id: "visa-applicants",
    title: "Visa & Immigration Applicants",
    line: "Strengthen professional visibility.",
    text: "For professionals building a career in the United States, we provide media strategy and visibility as part of a broader professional profile. This is a media service, not legal advice.",
    services: ["media-for-visa", "personal-branding", "linkedin-optimization"],
  },
];

// The six cards of the home page (rebrand brief, section 18).
export const homeAudiences = [
  { title: "Founders", text: "Build authority around the person building the company.", href: "/who-we-help#founders" },
  { title: "Startups", text: "Create visibility from launch to scale.", href: "/who-we-help#startups" },
  { title: "CEOs & Executives", text: "Turn expertise into influence.", href: "/who-we-help#executives" },
  { title: "Brands", text: "Build awareness, trust and demand.", href: "/services" },
  { title: "Creators", text: "Grow influence and commercial opportunities.", href: "/who-we-help#creators" },
  { title: "AI & Technology", text: "Make complex innovation understandable and visible.", href: "/who-we-help#technology" },
];

export const audiencesHero = {
  kicker: "Who we help",
  title: "Built for people with something to say.",
  lead: "Founders, companies, executives and creators come to us with different goals. Each needs a different combination of credibility, reach, influence and conversion.",
};

export const audiencesCta = {
  kicker: "Don't see yourself here?",
  title: "Tell us what you are building",
  text: "We will tell you honestly whether we are the right partner, and which services would make a difference.",
};
