// Content for the FAQs page (and the FAQ blocks on other pages). Edit copy here, not in components.
// Rewritten for the PR and marketing studio positioning.
// TODO(client): review every answer before launch.

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  /** Shown as a short list on other pages. */
  featured?: boolean;
  /** Adds email + consultation buttons under the answer. */
  contactActions?: boolean;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
  {
    id: "working-with-us",
    title: "Working with us",
    items: [
      {
        id: "what-is-crimson",
        q: "What does The Crimson PR do?",
        a: "We are a global PR and marketing studio. We help brands, founders, executives and creators build visibility through PR, media, influencer marketing, social media, paid advertising, LinkedIn, personal branding, podcasts and content.",
        featured: true,
      },
      {
        id: "who-we-work-with",
        q: "Who do you work with?",
        a: "Founders, startups, CEOs and executives, creators, technology and AI companies, professional services firms and international businesses. We also run a specialist media service for visa and immigration applicants.",
        featured: true,
      },
      {
        id: "where-to-start",
        q: "I am not sure which service I need. Where do I start?",
        a: "Tell us what you are trying to make visible and who needs to see it. We will recommend the combination of services that fits, which is often smaller than people expect.",
        featured: true,
        contactActions: true,
      },
      {
        id: "one-service",
        q: "Can I hire you for a single service?",
        a: "Yes. Many clients start with one service, such as PR or LinkedIn, and add others when they see what works.",
      },
      {
        id: "where-are-you",
        q: "Do you work with clients outside the United States?",
        a: "Yes. We work with clients and media across North America, Europe, the Middle East, Asia, Africa, Australia and Latin America.",
      },
    ],
  },
  {
    id: "services",
    title: "Services and results",
    items: [
      {
        id: "coverage-guaranteed",
        q: "Can you guarantee media coverage?",
        a: "Editorial decisions belong to the media, so no honest agency can promise a specific article in a specific outlet. We agree the scope and the target media with you before work begins, and we report on what was achieved.",
        featured: true,
      },
      {
        id: "which-outlets",
        q: "Which media outlets do you work with?",
        a: "Our network covers business, technology, finance, entrepreneurship, lifestyle, healthcare and AI media across regions. The right outlets depend on your story and your audience, and we propose them for each campaign.",
      },
      {
        id: "who-writes",
        q: "Who creates the content?",
        a: "Our team writes, designs, films and edits. You review and approve everything before it is published or sent to media.",
      },
      {
        id: "measure",
        q: "How do you measure results?",
        a: "Against the goal agreed at the start. That can be coverage and reach for PR, engagement and audience growth for social, or leads and conversions for paid campaigns.",
        featured: true,
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and timelines",
    items: [
      {
        id: "pricing",
        q: "How much does it cost?",
        a: "It depends on the scope. After a first conversation we send a written proposal with a clear price. The contact form asks for a budget range so we can recommend something realistic.",
        featured: true,
        contactActions: true,
      },
      {
        id: "how-long",
        q: "How long does a project take?",
        a: "A press release or a LinkedIn profile can be ready in days. Campaigns across several channels are planned over weeks or months. You get a timeline with the proposal.",
        featured: true,
      },
      {
        id: "custom-offer",
        q: "Can I get a custom offer?",
        a: "Yes. Email us at hello@thecrimsonpr.com or book a consultation and we will put together an offer for your situation.",
        contactActions: true,
      },
    ],
  },
  {
    id: "visa-media",
    title: "Visa and immigration media",
    items: [
      {
        id: "visa-guarantee",
        q: "Does media coverage guarantee visa approval?",
        a: "No. Media visibility is not a guarantee of immigration approval. Immigration eligibility and legal strategy should be reviewed with a qualified immigration attorney.",
      },
      {
        id: "visa-categories",
        q: "Which applicants do you support?",
        a: "We provide media strategy and visibility for applicants pursuing categories such as O-1, EB-1, EB-2 NIW, E-2 and L-1, as part of their broader professional profile.",
      },
      {
        id: "immigration-attorney",
        q: "Do you work with my immigration attorney?",
        a: "Yes. We coordinate with the attorney you choose. They decide how any published work is used.",
      },
      {
        id: "law-firm",
        q: "Are you a law firm?",
        a: "No. The Crimson PR is a PR and marketing studio. We do not provide legal advice or represent anyone before an immigration authority.",
        featured: true,
      },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((c) => c.items);
export const featuredFaqs = allFaqs.filter((f) => f.featured).slice(0, 6);

/** Hero "at a glance" card: each fact links to the answer that explains it. */
export const faqQuickFacts = [
  { value: "One studio", label: "PR, media, creators, social, paid and content", href: "#what-is-crimson" },
  { value: "Any starting point", label: "One service or a full campaign", href: "#one-service" },
  { value: "Written proposal", label: "Clear scope, price and timeline", href: "#pricing" },
  { value: "Not a law firm", label: "Visa media is a media service", href: "#law-firm" },
];

export const faqsHero = {
  kicker: "FAQs",
  title: "Questions, answered.",
  lead: "How we work, what our services include, and what to expect on pricing and timelines.",
};
