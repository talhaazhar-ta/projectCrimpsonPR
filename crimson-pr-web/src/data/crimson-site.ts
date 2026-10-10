// Site-wide content for The Crimson PR: contact details, navigation, footer, numbers and outlet logos.
// Edit copy here, not in components.

import { serviceHref, services } from "./crimson-services";
import { audiences } from "./crimson-audiences";
import { asset } from "@/lib/asset";

export const siteUrl = "https://thecrimsonpr.com";

/**
 * Where the enquiry and newsletter forms post to. Set only in the WordPress build
 * (`/wp-json/crimson/v1`, served by the plugin in ../wordpress). When empty the site shows no forms.
 */
export const formsBase = process.env.NEXT_PUBLIC_FORMS_BASE ?? "";

/** Small brand descriptor (top bar, footer, metadata). */
export const tagline = "PR. Media. Influence. Growth.";
/** Main campaign statement (hero, footer). */
export const statement = "Make your brand impossible to ignore.";
export const positioning = "We build visibility for brands, founders and people shaping what comes next.";

const consultUrl = "https://calendly.com/hello-thecrimsonpr/30min";

export const contact = {
  phone: "+1 (305) 765-2189",
  phoneHref: "tel:+13057652189",
  email: "hello@thecrimsonpr.com",
  consultUrl,
  // "Start a project" opens the booking page too; the enquiry form, when there is one, sits on /contact.
  projectUrl: consultUrl,
  whatsappUrl: "https://wa.me/13057652189",
  // TODO(client): only LinkedIn is a confirmed profile. Add the real URL to each of the others to show it in the footer.
  socials: [
    { label: "Instagram", icon: "fab fa-instagram", href: "" },
    { label: "LinkedIn", icon: "fab fa-linkedin-in", href: "https://www.linkedin.com/company/the-crimson-pr" },
    { label: "Facebook", icon: "fab fa-facebook-f", href: "" },
    { label: "YouTube", icon: "fab fa-youtube", href: "" },
    { label: "TikTok", icon: "fab fa-tiktok", href: "" },
    { label: "X", icon: "fab fa-x-twitter", href: "" },
  ].filter((s) => s.href),
};

/** The brand vocabulary, shown as a moving line under the home hero. */
export const brandWords = ["PR", "Media", "Influence", "Visibility", "Authority", "Growth", "Digital", "Content", "Personal brand", "Reputation"];

export const cta = {
  primary: "Start a project",
  secondary: "Book a consultation",
};

export type NavLink = { label: string; href: string };
// A parent with `href` is a link plus a submenu toggle; without it, it is a toggle only.
export type NavItem = { label: string; href?: string; children?: NavLink[] };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "What we do",
    href: "/services",
    children: services.map((s) => ({ label: s.navLabel, href: serviceHref(s.slug) })),
  },
  {
    label: "Who we help",
    href: "/who-we-help",
    children: audiences.map((a) => ({ label: a.title, href: `/who-we-help#${a.id}` })),
  },
  { label: "Our work", href: "/our-work" },
  { label: "Media network", href: "/global-media" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerCompany: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Our work", href: "/our-work" },
  { label: "Media network", href: "/global-media" },
  { label: "Insights", href: "/insights" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const footerServices: NavLink[] = [
  { label: "PR", href: "/pr-agency" },
  { label: "Media", href: "/global-media" },
  { label: "Influencer marketing", href: "/influencer-marketing" },
  { label: "Social media", href: "/social-media-marketing" },
  { label: "Performance marketing", href: "/performance-marketing" },
  { label: "LinkedIn", href: "/linkedin-optimization" },
  { label: "Personal branding", href: "/personal-branding" },
  { label: "Podcast production", href: "/podcast-production" },
  { label: "Content studio", href: "/content-production" },
  { label: "Visa media", href: "/media-for-visa" },
  { label: "AI & technology PR", href: "/ai-pr" },
];

// The five points from the client's graphic (hero arc and the stats band).
// TODO(client): the prices and the competitor comparison are the client's own claims; keep them current.
export const benefits = [
  { title: "Save on PR", text: "Competitors charge $400–$500+." },
  { title: "Start at $50–$100", text: "Professional PR at a better price." },
  { title: "Reach 500+ media outlets", text: "Get your story in front of premium publishers." },
  { title: "One-time payment", text: "No long-term contracts or recurring fees." },
  { title: "No hidden charges", text: "Simple, transparent pricing from the start." },
];

// Sliced from the original site's logos-pub.png (public/assets/img/crimson/outlets/).
// TODO(client): keep only outlets clients have actually been featured in, and only where the logo may be shown.
const outletNames: [string, string][] = [
  ["forbes", "Forbes"], ["msnbc", "MSNBC"], ["new-york-times", "The New York Times"], ["reuters", "Reuters"],
  ["bloomberg", "Bloomberg"], ["wsj", "The Wall Street Journal"], ["cnn", "CNN"], ["ibt", "International Business Times"],
  ["usa-today", "USA Today"], ["yahoo-finance", "Yahoo Finance"], ["benzinga", "Benzinga"], ["entrepreneur", "Entrepreneur"],
  ["washington-post", "The Washington Post"], ["associated-press", "Associated Press"], ["huffpost", "HuffPost"],
  ["buzzfeed", "BuzzFeed"], ["worldnews", "WorldNews"], ["medium", "Medium"], ["pbs", "PBS"], ["abc-news", "ABC News"],
  ["nbc", "NBC"], ["fox", "FOX"], ["cbs", "CBS"], ["the-cw", "The CW"], ["google-news", "Google News"],
  ["yahoo-news", "Yahoo News"], ["nasdaq", "Nasdaq"], ["zacks", "Zacks"], ["dow-jones", "Dow Jones"],
  ["business-insider", "Business Insider"], ["msn", "MSN"], ["financial-content", "FinancialContent"],
  ["marketwatch", "MarketWatch"], ["morningstar", "Morningstar"], ["4-traders", "4-traders"],
  ["star-tribune", "Star Tribune"], ["techbullion", "TechBullion"], ["grit-daily", "Grit Daily"],
  ["digital-journal", "Digital Journal"], ["ceo-weekly", "CEO Weekly"], ["ai-time-journal", "AI Time Journal"],
];

export const outletLogos = outletNames.map(([file, name]) => ({
  name,
  src: asset(`/assets/img/crimson/outlets/${file}.png`),
}));

/** rel for links that open in a new tab. */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

/** JSON-LD for a <script> tag, with "<" escaped so content can't close the tag. */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
