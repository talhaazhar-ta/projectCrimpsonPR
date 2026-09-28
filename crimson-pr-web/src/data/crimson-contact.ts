// Content for the Contact page. Edit copy here, not in components.
// TODO(client): confirm the reply-time promise and the office hours before launch.

export const contactHero = {
  kicker: "Contact us",
  title: "Let's get in touch",
  lead: "Tell us your visa category, your field and your timeline. We will reply with a clear plan and a custom offer. The first call is free.",
};

/** Services from the original contact form, plus the query value used for deep links (?service=). */
export const serviceOptions = [
  { id: "media-pr-articles", label: "Get published in media outlets" },
  { id: "scientific-publications", label: "Scientific publications" },
  { id: "citations", label: "Citations" },
  { id: "business-plan", label: "Business plan" },
  { id: "ebook", label: "Ebook" },
  { id: "influencer-marketing", label: "Influencer marketing" },
] as const;

export const visaOptions = [
  "O-1",
  "EB-1",
  "EB-2 NIW",
  "E-2",
  "L-1",
  "Academic or other talent visa",
  "Not sure yet",
] as const;

export const contactSteps = [
  { no: "I", title: "We reply", text: "A member of the team answers within one business day, usually sooner." },
  { no: "II", title: "Free consultation", text: "A 30-minute call to understand your profile, visa category and deadline." },
  { no: "III", title: "Custom offer", text: "You get a written plan and price for the services that fit your petition." },
];

export const contactStepsHead = {
  kicker: "What happens next",
  title: "From your message to a plan",
};

export const contactCta = {
  kicker: "Prefer to talk?",
  title: "Book a free 30-minute consultation",
  text: "Walk through your case with us and leave with a clear plan, whether or not you decide to work with us.",
};

/** Ids of questions from crimson-faqs.ts shown on this page. */
export const contactFaqIds = ["custom-offer", "how-long", "outlet-cost", "law-firm"];

export const replyNote = "We reply within one business day.";

/** Service taglines from the original contact page. */
export const helpWith = [
  { for: "E-2, EB-2 NIW, L-1", what: "Business plans" },
  { for: "O-1, EB-1, EB-2", what: "Media and publications" },
  { for: "Academia and talent-based visas", what: "Scientific publications" },
];
