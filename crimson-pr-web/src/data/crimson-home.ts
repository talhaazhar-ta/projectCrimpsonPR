// Content for The Crimson PR home page, in the order the sections appear. Edit copy here, not in components.
// Site-wide content (contact, navigation, numbers) lives in crimson-site.ts.

import { postHref, sortedPosts } from "./crimson-blog";
import { getService, serviceHref } from "./crimson-services";

const svc = (slug: string) => {
  const s = getService(slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};

// 01 Hero
export const hero = {
  kicker: "PR. Media. Influence. Growth.",
  title: "Make your brand impossible to ignore.",
  text: [
    "The Crimson PR is a global PR and marketing studio helping brands, founders, executives and creators build visibility through media, influence, content and digital growth.",
    "From global media relations and influencer campaigns to social media, paid advertising and executive positioning, we turn expertise into attention and attention into opportunity.",
  ],
  // Label of the main button; it opens the booking page (`contact.projectUrl` in crimson-site.ts).
  primary: "Start a project",
  secondary: { label: "Explore our services", href: "/services" },
  // Heading for the five points beside the headline (the points are `benefits` in crimson-site.ts).
  arcLabel: "Why The Crimson PR",
};

// 02 Global reach
export const reach = {
  kicker: "Global reach",
  title: "Reach without borders.",
  text: "From regional publications to international business, technology, lifestyle and industry media, our network gives brands access to opportunities across markets and audiences.",
};

// 03 What we do
export const whatWeDo = {
  kicker: "What we do",
  title: "One studio. Every layer of visibility.",
  text: [
    "Your audience doesn't live in one channel, and neither should your marketing.",
    "We combine PR, media, creators, social, advertising and personal branding into integrated visibility systems designed around your goals.",
  ],
  cards: [
    { no: "01", title: "PR", text: svc("pr-agency").summary, href: serviceHref("pr-agency") },
    { no: "02", title: "Media", text: "A global network of outlets across business, technology, finance and lifestyle.", href: "/global-media" },
    { no: "03", title: "Influencers", text: svc("influencer-marketing").summary, href: serviceHref("influencer-marketing") },
    { no: "04", title: "Social", text: svc("social-media-marketing").summary, href: serviceHref("social-media-marketing") },
    { no: "05", title: "Performance", text: svc("performance-marketing").summary, href: serviceHref("performance-marketing") },
    { no: "06", title: "LinkedIn", text: svc("linkedin-optimization").summary, href: serviceHref("linkedin-optimization") },
    { no: "07", title: "Personal brand", text: svc("personal-branding").summary, href: serviceHref("personal-branding") },
    { no: "08", title: "Podcasts", text: svc("podcast-production").summary, href: serviceHref("podcast-production") },
  ],
  all: { label: "See all services", href: "/services" },
};

// 04 Global media
export const globalMedia = {
  kicker: "Global media",
  title: "Your story. The world's media.",
  statement: "500+ media outlets. Global reach.",
  text: "We work across a broad network of media outlets spanning business, technology, finance, entrepreneurship, lifestyle, healthcare, innovation, AI and specialist industries.",
  categories: ["Business", "Tech", "Finance", "AI", "Startups", "Lifestyle", "Healthcare", "Entrepreneurship"],
  cta: { label: "Explore our media network", href: "/global-media" },
};

export type Feature = {
  id: string;
  kicker: string;
  title: string;
  text: string[];
  itemsLabel?: string;
  items?: string[];
  platforms?: string[];
  cta: { label: string; href: string };
  note?: string;
};

const featureOf = (slug: string, id: string, kicker: string, take = 8): Feature => {
  const s = svc(slug);
  return {
    id,
    kicker,
    title: s.headline,
    text: s.description,
    itemsLabel: s.itemsLabel,
    items: s.items.slice(0, take),
    platforms: s.platforms,
    cta: { label: s.exploreLabel, href: serviceHref(slug) },
    note: s.disclaimer,
  };
};

// 05 Influence
export const influence = featureOf("influencer-marketing", "influence", "Influence");

// 06 Digital growth
export const digitalGrowth = {
  kicker: "Digital growth",
  title: "Social, paid and content, working as one.",
  text: "We plan social, paid media and content together, so each one makes the others work harder.",
  columns: [
    {
      title: "Social",
      headline: svc("social-media-marketing").headline,
      items: ["Social media strategy", "Short-form video", "Community management", "Analytics"],
      cta: { label: svc("social-media-marketing").exploreLabel, href: serviceHref("social-media-marketing") },
    },
    {
      title: "Paid ads",
      headline: svc("performance-marketing").headline,
      items: ["Meta, Google and LinkedIn Ads", "Lead generation", "Retargeting", "Conversion tracking"],
      cta: { label: svc("performance-marketing").exploreLabel, href: serviceHref("performance-marketing") },
    },
    {
      title: "Content",
      headline: svc("content-production").headline,
      items: ["Video production", "Founder interviews", "Photography and design", "Copywriting"],
      cta: { label: svc("content-production").exploreLabel, href: serviceHref("content-production") },
    },
  ],
};

// 07 Personal brand
export const personalBrand = featureOf("personal-branding", "personal-brand", "Personal brand");

export const personalBrandAssets = ["Media bio", "Press kit", "Speaking profile"];

// 08 AI & technology
export const aiTech = featureOf("ai-pr", "ai-technology", "AI & technology");
export const aiHeadlines = [
  { tag: "Founder PR", head: "The founder explaining what the model actually does" },
  { tag: "Product launch", head: "A launch that technology media can follow" },
  { tag: "Thought leadership", head: "Where the industry goes next, in plain language" },
];

// 09 Podcast / content studio
export const studio = featureOf("podcast-production", "studio", "Podcast & content studio");

// 10 Integrated campaign
export const campaign = {
  kicker: "Integrated campaigns",
  title: "One story. Multiple channels.",
  text: "We don't sell isolated services. We build integrated visibility systems, where each channel adds a point of credibility to the last.",
  example: "Example: launching an AI startup",
  steps: [
    { channel: "PR", text: "Founder feature and technology media" },
    { channel: "LinkedIn", text: "Founder thought leadership" },
    { channel: "Influencers", text: "Technology creators" },
    { channel: "Social", text: "Reels and short-form content" },
    { channel: "Podcast", text: "Founder interview" },
    { channel: "Paid media", text: "Retargeting and lead generation" },
  ],
  result: { channel: "Result", text: "A recognizable brand with multiple points of credibility." },
};

// 12 Visa / immigration media
export const visaMedia = featureOf("media-for-visa", "visa-media", "Specialist service", 6);
export const visaCategories = { label: svc("media-for-visa").audienceLabel ?? "Categories", items: (svc("media-for-visa").audience ?? []).slice(0, 5) };

// 13 About
export const aboutTeaser = {
  kicker: "About",
  title: "We believe great stories deserve great distribution.",
  text: [
    "The Crimson PR is a global PR and marketing studio built around one simple idea: visibility creates opportunity.",
    "We work with founders, companies, executives, creators and ambitious brands to transform expertise, ideas and stories into visibility across media, social platforms, creators and digital channels.",
  ],
  cta: { label: "About The Crimson PR", href: "/about" },
};

// 15 Final CTA
export const finalCta = {
  kicker: "PR. Media. Influence. Growth.",
  title: "Ready to be seen?",
  text: "Tell us what you're building, launching or trying to make visible.",
};

// The Crimson approach (services and about pages).
export const approach = {
  kicker: "The Crimson approach",
  title: "Strategy first. Visibility second. Growth always.",
  steps: [
    { no: "01", title: "Discover", text: "We understand your business, audience, positioning and goals." },
    { no: "02", title: "Position", text: "We identify the story, message and channels that can differentiate you." },
    { no: "03", title: "Create", text: "We develop campaigns, content, media assets and creative direction." },
    { no: "04", title: "Distribute", text: "We activate media, influencers, social channels and paid campaigns." },
    { no: "05", title: "Optimize", text: "We measure performance, learn from the data and improve the next campaign." },
  ],
};

// Latest three stories from /insights (newest first).
export const posts = sortedPosts.slice(0, 3).map((p) => ({
  title: p.title,
  date: p.displayDate,
  img: p.img,
  href: postHref(p.slug),
}));
