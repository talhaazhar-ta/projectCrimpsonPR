// Content for the Contact page. Edit copy here, not in components.
// TODO(client): confirm the reply-time promise before launch.

export const contactHero = {
  kicker: "Contact",
  title: "Have something worth talking about?",
  lead: "Tell us what you're building, launching or trying to make visible. We'll recommend the right combination of PR, media, creators, content and digital marketing.",
};

/** "What do you need help with?" options, plus the query value used for deep links (?service=). */
export const serviceOptions = [
  { id: "pr-media", label: "PR & Media" },
  { id: "influencer-marketing", label: "Influencer Marketing" },
  { id: "social-media", label: "Social Media" },
  { id: "performance-marketing", label: "Performance Marketing" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "personal-branding", label: "Personal Branding" },
  { id: "podcast", label: "Podcast" },
  { id: "content-production", label: "Content Production" },
  { id: "ai-tech-pr", label: "AI/Tech PR" },
  { id: "visa-media", label: "Visa/Immigration Media" },
  { id: "full-campaign", label: "Full Marketing Campaign" },
  { id: "other", label: "Other" },
] as const;

export const budgetOptions = [
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Not sure yet",
] as const;

/** The enquiry form card. Shown only where the forms can send (`formsBase` in crimson-site.ts). */
export const contactForm = {
  title: "Send us your brief",
  text: "Tell us what you need and we will come back with a recommendation.",
};

/** The booking card. */
export const contactBooking = {
  title: "Book a consultation",
  text: "Pick a time that suits you. The call is 30 minutes, and you leave with a clear recommendation.",
  points: ["Times are shown in your own time zone", "You get a confirmation and a calendar invite by email"],
};

export const contactSteps = [
  { no: "01", title: "You book", text: "Choose a time on our calendar. You get a confirmation and a calendar invite." },
  { no: "02", title: "Consultation", text: "A 30-minute call to understand your goals, audience and timeline." },
  { no: "03", title: "Proposal", text: "You get a written plan and price for the mix of services that fits." },
];

export const contactStepsHead = {
  kicker: "What happens next",
  title: "From your call to a plan",
};

export const contactCta = {
  kicker: "Prefer to talk?",
  title: "Book a 30-minute consultation",
  text: "Walk through your goals with us and leave with a clear recommendation.",
};

/** Ids of questions from crimson-faqs.ts shown on this page. */
export const contactFaqIds = ["where-to-start", "pricing", "how-long", "law-firm"];

export const replyNote = "We reply within one business day.";

export const helpWith = [
  "PR and global media",
  "Influencers and social",
  "Performance marketing",
  "LinkedIn and personal brand",
  "Podcasts and content",
  "Visa and immigration media",
];
