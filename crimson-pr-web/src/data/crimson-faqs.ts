// Content for the FAQs page (and the FAQ block on the home page). Edit copy here, not in components.
// TODO(client): review every answer before launch.

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  /** Shown as a short list on the home page. */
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
    id: "media",
    title: "Media PR articles",
    items: [
      {
        id: "published-in-media-outlets",
        q: "Will you get me published in media outlets as per my visa requirement?",
        a: "Yes. We write the article to match your talent visa requirements and publish it in renowned media outlets with the right domain authority, viewership and article type.",
      },
      {
        id: "forbes-inc-entrepreneur",
        q: "Can you get me into Forbes, Inc. or Entrepreneur?",
        a: "Yes, we can get you into top outlets, but placements at that level come at a higher cost. Book a free consultation and we will tell you what is realistic for your profile.",
      },
      {
        id: "coverage-guaranteed",
        q: "Is coverage guaranteed?",
        a: "Yes. If we can't secure the agreed placement, you get your money back.",
        featured: true,
      },
      {
        id: "articles-as-uscis-evidence",
        q: "Will the articles count as evidence for USCIS?",
        a: "We focus on outlets and formats that are commonly submitted as evidence, such as published material about you in major or trade media. Your immigration attorney decides how to present it in your petition.",
        featured: true,
      },
    ],
  },
  {
    id: "science",
    title: "Scientific publications",
    items: [
      {
        id: "first-scientific-publication",
        q: "I have never written a scientific publication. How will you help me?",
        a: "We work with PhD students and match your field with their research. That way we write a publication that fits your profile, then help you publish it with journals and conferences such as IEEE or Springer.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and timelines",
    items: [
      {
        id: "outlet-cost",
        q: "How much will these outlets cost me?",
        a: "The starting price for each media outlet is 700 USD. Prices for top-tier outlets are higher.",
      },
      {
        id: "how-long",
        q: "How long does the service take?",
        // TODO(client): the home page used to say "3 business days"; the original FAQ said 3–5. Confirm.
        a: "Most projects are completed within 3 to 5 business days. Timelines vary with your package, or if the content needs extra editing to meet our quality standards. If you choose any publishing add-ons, allow an extra 1 to 4 business days. Scientific journals follow their own review process.",
        featured: true,
      },
      {
        id: "custom-offer",
        q: "Can I get a custom offer?",
        a: "Yes. Email us at hello@thecrimsonpr.com or book a free consultation call and we will put together an offer for your situation.",
        contactActions: true,
      },
    ],
  },
  {
    id: "working-with-us",
    title: "Working with us",
    items: [
      {
        id: "visa-categories",
        q: "Which visa categories do you support?",
        a: "We build evidence for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitions, as well as academic and talent-based visas.",
        featured: true,
      },
      {
        id: "immigration-attorney",
        q: "Do you work with my immigration attorney?",
        a: "Yes. We regularly coordinate with attorneys so the articles, publications and business plan fit the overall petition strategy.",
        featured: true,
      },
      {
        id: "law-firm",
        q: "Are you a law firm?",
        a: "No. The Crimson PR is a PR and publishing agency. We don't provide legal advice or represent you before USCIS.",
        featured: true,
      },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((c) => c.items);
export const featuredFaqs = allFaqs.filter((f) => f.featured);

/** Hero "at a glance" card: each fact links to the answer that explains it. */
export const faqQuickFacts = [
  { value: "From $700", label: "Per media outlet", href: "#outlet-cost" },
  { value: "3 to 5 days", label: "Typical turnaround", href: "#how-long" },
  { value: "Money back", label: "If coverage isn't secured", href: "#coverage-guaranteed" },
  { value: "5 visa types", label: "O-1, EB-1, EB-2 NIW, E-2, L-1", href: "#visa-categories" },
];
