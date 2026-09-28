// Content for The Crimson PR Service page. Edit copy here, not in components.
// Source: the original per-service pages (mediaPrArticlesPage/, scientificPublicationsPage/, citationsPage/,
// businessPlanPage/, influencerMarketingPage/, eBookPage/), with typos fixed and template filler removed.
// The original Service page only held template placeholders (lorem ipsum cards, sample pricing, a demo video),
// so none of that is carried over.
// TODO(client): the Influencer Marketing and Ebook source pages were copies of the Scientific Publications
// page, so their copy below is new and needs a review.
import { featuredFaqs } from "./crimson-faqs";
import { siteUrl } from "./crimson-home";

export const servicesHero = {
  kicker: "PR for visas, academia and business",
  title: "Our services",
  lead:
    "Media coverage, scientific publications, citations and business plans, written and placed for you, so your petition rests on a documented public record.",
};

export type ServiceImage = { src: string; alt: string; width: number; height: number };

export type ServiceDetail = {
  id: string;
  no: string;
  title: string;
  kicker: string;
  intro: string[];
  points: string[];
  bestFor: string[];
  qa: { q: string; a: string };
  href: string;
  cta: string;
  images?: ServiceImage[];
  figure?: "outlets" | "book";
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "media-pr-articles",
    no: "01",
    title: "Media PR Articles",
    kicker: "Published material about you",
    intro: [
      "The Crimson PR secures coverage in top-tier media outlets for businesses, brands and individuals. We craft feature articles, thought-leadership pieces and interviews that raise your visibility and reinforce your authority.",
      "We also tailor each piece to the requirements of visa applications such as EB-1A and O-1A, so the coverage helps demonstrate your exceptional ability.",
    ],
    points: [
      "Articles carry a title that names your achievements",
      "Every article shows your exceptional ability",
      "Placed in outlets with good domain authority",
      "Published in as little as 3 days, with guaranteed coverage or your money back",
    ],
    bestFor: ["O-1", "EB-1A", "EB-2 NIW"],
    qa: {
      q: "Will you also write the articles for me?",
      a: "Yes. Our packages include the writing and the publishing on your behalf.",
    },
    href: `${siteUrl}/media-pr-articles/`,
    cta: "See media PR articles",
    figure: "outlets",
  },
  {
    id: "scientific-publications",
    no: "02",
    title: "Scientific Publications",
    kicker: "Authorship of scholarly articles",
    intro: [
      "We provide compelling evidence of your original contributions and the impact they have made in your field, whether in science, academia, the arts, athletics or business.",
      "Our team documents your achievements and the significance of your work, which strengthens your professional reputation and supports your petition.",
    ],
    points: [
      "Journals and conferences with a high impact factor",
      "Publication in IEEE and Springer venues",
      "Written together with PhD students in your field",
    ],
    bestFor: ["O-1", "EB-1A", "EB-2 NIW", "Academics"],
    qa: {
      q: "Will my articles show in my Google Scholar profile?",
      a: "Yes. We help set up your profile and index the articles, but indexing takes about 2 to 3 months.",
    },
    href: `${siteUrl}/scientific-publications/`,
    cta: "See scientific publications",
    images: [
      { src: "/assets/img/crimson/ieee.png", alt: "IEEE", width: 200, height: 90 },
      { src: "/assets/img/crimson/springer.png", alt: "Springer", width: 200, height: 90 },
      { src: "/assets/img/crimson/els.png", alt: "Elsevier", width: 200, height: 90 },
    ],
  },
  {
    id: "citations",
    no: "03",
    title: "Citations",
    kicker: "Citations and industry contribution",
    intro: [
      "We help secure citations that validate your original contributions to your industry. Your work is referenced by reputable sources, which supports your professional profile.",
      "Citations show the impact and significance of what you have done, and back your case with evidence of your influence in the field.",
    ],
    points: [
      "Cited by researchers in your field",
      "Visibility across Google Scholar and Semantic Scholar",
      "Volume that matches your goals, from a few to 100 and more",
    ],
    bestFor: ["O-1", "EB-1A", "EB-2 NIW", "Academics"],
    qa: {
      q: "How many citations can you get me?",
      a: "As many as you need. We can get you 100 citations and more.",
    },
    href: `${siteUrl}/citations/`,
    cta: "See citations",
    images: [
      { src: "/assets/img/crimson/ss.png", alt: "Semantic Scholar", width: 200, height: 90 },
      { src: "/assets/img/crimson/googlesc.png", alt: "Google Scholar", width: 200, height: 90 },
    ],
  },
  {
    id: "business-plan",
    no: "04",
    title: "Business Plans",
    kicker: "E-2, EB-2 NIW and L-1",
    intro: [
      "We write detailed business plans built for the EB-2 NIW, E-2 and L-1 categories. Each plan meets the specific requirements of the visa and shows the viability and potential of your venture.",
      "The plan presents your strategic vision, market analysis, financial projections and your contribution to the U.S. economy, in the form immigration officers expect.",
    ],
    points: [
      "Market analysis and five-year financial projections",
      "Hiring plan and contribution to the U.S. economy",
      "Custom written for your industry by experts in that field",
    ],
    bestFor: ["E-2", "EB-2 NIW", "L-1"],
    qa: {
      q: "Can you write a business plan for any industry?",
      a: "Yes. We have experts from all industries and we write your plan for your industry.",
    },
    href: `${siteUrl}/business-plan/`,
    cta: "See business plans",
    figure: "book",
  },
  {
    id: "influencer-marketing",
    no: "05",
    title: "Influencer Marketing",
    kicker: "Reach through credible voices",
    intro: [
      "We connect your profile with credible voices in your industry, building reach and recognition beyond the publications themselves.",
      "Each collaboration is documented, so it adds to the public record that supports your petition and your brand.",
    ],
    points: [
      "Voices that are relevant to your industry",
      "Documented collaborations you can reference",
      "Reach that complements your press and publications",
    ],
    bestFor: ["O-1", "EB-1A", "Founders"],
    qa: {
      q: "Do I need this alongside media articles?",
      a: "Not always. Book a free consultation and we will tell you which mix fits your case.",
    },
    href: `${siteUrl}/influencer-marketing/`,
    cta: "See influencer marketing",
  },
  {
    id: "ebook",
    no: "06",
    title: "Ebook",
    kicker: "Authorship that sets you apart",
    intro: [
      "We write a professional ebook in your name that shows your expertise and positions you as an authority in your field.",
      "It gives you a published work of your own to point to, alongside your articles and research.",
    ],
    points: [
      "Written for you around your field and achievements",
      "Professionally edited and formatted",
      "A lasting work that supports your authority",
    ],
    bestFor: ["O-1", "EB-1A", "Founders"],
    qa: {
      q: "Do I have to write the ebook myself?",
      a: "No. We write it with you, based on your expertise and your goals.",
    },
    href: `${siteUrl}/ebook/`,
    cta: "See the ebook service",
  },
];

// The three pillars from the original site's footer.
export const serviceGlance = [
  { value: "Media and publications", label: "For O-1, EB-1 and EB-2", href: "#media-pr-articles" },
  { value: "Scientific publications", label: "For academia and talent-based visas", href: "#scientific-publications" },
  { value: "Business plans", label: "For E-2, EB-2 NIW and L-1", href: "#business-plan" },
];

export const servicesFaqs = [
  ...serviceDetails.slice(0, 4).map((s) => ({ q: s.qa.q, a: s.qa.a })),
  ...featuredFaqs.slice(0, 3),
];

export const servicesCta = {
  kicker: "Not sure where to start?",
  title: "Tell us your visa category and we will map the right services",
  text: "The first call is free. We will look at your profile, match it to the evidence your petition needs and propose a plan.",
};
