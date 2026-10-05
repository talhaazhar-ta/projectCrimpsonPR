// Content for /us-visa-media. Edit copy here, not in components.
// Source: the rebrand brief (section 16). The Crimson PR is a media and marketing partner, not a law firm:
// nothing here may state or imply that media coverage leads to visa approval.

import { visaDisclaimer } from "./crimson-services";

export const usVisaHero = {
  kicker: "U.S. immigration & professional visibility",
  title: "Visibility for people building their next chapter in the United States.",
  lead: "For founders, executives, technology professionals, entrepreneurs and high-achieving professionals building businesses and careers in the United States, strategic visibility can become an important part of professional positioning.",
  cta: "Talk to our media team",
};

export const usVisaRole = {
  kicker: "Our role",
  title: "A media and marketing partner, not a law firm.",
  paragraphs: [
    "Our role is to help communicate your expertise, achievements, leadership and professional story through credible media and digital channels.",
    "Your immigration attorney advises on eligibility and legal strategy. We work on how your professional story is told and where it is seen.",
  ],
};

// TODO(client): review these three blocks; written for the site from the brief's list of what we communicate.
export const usVisaPillars = [
  { title: "Expertise", text: "Features and thought leadership that explain what you know and why it matters in your field." },
  { title: "Achievements", text: "Coverage of the work, results and milestones you can document." },
  { title: "Leadership", text: "Interviews and profiles that show the role you play in your company or industry." },
];

export const usVisaWho = ["Founders", "Executives", "Technology professionals", "Entrepreneurs", "High-achieving professionals"];

export const usVisaLegal = {
  title: "Legal disclaimer",
  paragraphs: [
    visaDisclaimer,
    "The Crimson PR is a PR and marketing studio. We are not a law firm, we do not provide legal advice and we do not represent anyone before U.S. Citizenship and Immigration Services or any other authority.",
  ],
};

export const usVisaFaqs = [
  { q: "Does media coverage guarantee a visa or green card?", a: visaDisclaimer },
  { q: "Do you give immigration advice?", a: "No. Questions about eligibility, categories and evidence belong with a qualified immigration attorney. We handle media strategy and visibility." },
  { q: "Can you work with my attorney?", a: "Yes. We coordinate with the attorney you choose, and they decide how any published work is used." },
  { q: "I already have a strong career. Why would I need visibility?", a: "Strong work is not always visible work. We help put your expertise, achievements and leadership on the public record, in media relevant to your field." },
];
