// Content for The Crimson PR home page. Edit copy here, not in components.

const SITE = "https://thecrimsonpr.com";

export const contact = {
  phone: "+1 (305) 765-2189",
  phoneHref: "tel:+13057652189",
  email: "hello@thecrimsonpr.com",
  consultUrl: "https://calendly.com/hello-thecrimsonpr/30min",
  orderUrl: `${SITE}/media-pr-articles/`,
  socials: [
    { label: "LinkedIn", icon: "fab fa-linkedin-in", href: "https://www.linkedin.com/company/the-crimson-pr" },
    { label: "Facebook", icon: "fab fa-facebook-f", href: "https://facebook.com/" },
    { label: "Instagram", icon: "fab fa-instagram", href: "https://instagram.com/" },
  ],
};

export const services = [
  {
    no: "01",
    title: "Media PR Articles",
    text: "Placements in leading news and trade outlets, giving you verifiable press for O-1, EB-1 and EB-2 NIW evidence.",
    href: `${SITE}/media-pr-articles/`,
  },
  {
    no: "02",
    title: "Scientific Publications",
    text: "Support to publish your research in indexed journals and conferences as proof of scholarly authorship.",
    href: `${SITE}/scientific-publications/`,
  },
  {
    no: "03",
    title: "Citations",
    text: "Grow the visibility and citation record of your published work across Google Scholar and Semantic Scholar.",
    href: `${SITE}/citations/`,
  },
  {
    no: "04",
    title: "Business Plans",
    text: "USCIS-ready business plans for EB-2 NIW, E-2 and L-1, with a compelling narrative and sound financials.",
    href: `${SITE}/business-plan/`,
  },
  {
    no: "05",
    title: "Influencer Marketing",
    text: "Amplify your profile through credible voices in your industry to build reach and recognition.",
    href: `${SITE}/influencer-marketing/`,
  },
  {
    no: "06",
    title: "Ebook",
    text: "Author a professionally written ebook that positions you as an authority in your field.",
    href: `${SITE}/ebook/`,
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: `${SITE}/about/` },
  { label: "Services", href: `${SITE}/service/`, children: services.map(({ title, href }) => ({ label: title, href })) },
  { label: "Insights", href: `${SITE}/blog/` },
  { label: "FAQs", href: `${SITE}/faqs/` },
  { label: "Contact", href: `${SITE}/contact/` },
];

// Sliced from the original site's logos-pub.png (public/assets/img/crimson/outlets/).
// TODO(client): keep only outlets clients have actually been featured in.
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
  src: `/assets/img/crimson/outlets/${file}.png`,
}));

export const heroSlides = [
  {
    id: "press",
    kicker: "For EB-1 · O-1 · EB-2 NIW petitioners",
    title: "Strategic media placements that build authority",
    text: "Improve your Google rankings and create verifiable press for your EB-1, O-1 and EB-2 NIW petition with articles in leading news and trade publications.",
    primary: { label: "Book a free consultation", href: "consult" },
    secondary: { label: "Get published in 3 days", href: "order" },
    visual: "clippings",
  },
  {
    id: "outlets",
    kicker: "Top media sites in just 3 days",
    title: "Get published in top media outlets in just 3 days",
    text: "We secure published material about you in leading professional and major trade publications, with guaranteed coverage or your money back.",
    primary: { label: "Order now", href: "order" },
    secondary: { label: "See the outlets", href: "#outlets" },
    visual: "logos",
  },
  {
    id: "academia",
    kicker: "Trusted by founders, executives & global professionals",
    title: "Scientific publications for academia and talent-based visas",
    text: "Evidence of your authorship of scholarly articles in professional or major trade publications and other major media.",
    primary: { label: "Get publications", href: `${SITE}/scientific-publications/` },
    secondary: { label: "Book a free consultation", href: "consult" },
    visual: "academia",
  },
];

export const mediaOutlets = {
  title: "Get published in top media outlets",
  text: [
    "Get featured in top-tier media outlets with The Crimson PR. We make sure your story reaches world-leading news platforms, with guaranteed coverage or your money back.",
    "We secure published material about you in leading professional or major trade publications and other prominent media, expanding your reach, visibility and credibility.",
  ],
  points: ["Published in as little as 3 days", "Guaranteed coverage or money back", "Links & screenshots for your petition"],
};

export const journals = [
  { name: "IEEE", src: "/assets/img/crimson/ieee.png" },
  { name: "Springer", src: "/assets/img/crimson/springer.png" },
  { name: "Elsevier", src: "/assets/img/crimson/els.png" },
  { name: "Semantic Scholar", src: "/assets/img/crimson/ss.png" },
  { name: "Google Scholar", src: "/assets/img/crimson/googlesc.png" },
];

export const pathways = [
  {
    id: "o1-eb1",
    tab: "O-1 / EB-1",
    title: "Extraordinary ability, documented.",
    intro:
      "O-1 and EB-1A officers look for sustained acclaim. We build the published record that shows it.",
    criteria: [
      "Published material about you in major media",
      "Authorship of scholarly articles",
      "Original contributions of major significance",
      "Leading or critical role for distinguished organizations",
    ],
    services: ["Media PR Articles", "Scientific Publications", "Citations"],
    cta: { label: "Plan my O-1 / EB-1 evidence", href: `${SITE}/media-pr-articles/` },
  },
  {
    id: "eb2-niw",
    tab: "EB-2 NIW",
    title: "Show your endeavor matters to the U.S.",
    intro:
      "A National Interest Waiver hinges on a well-argued proposed endeavor and proof you're positioned to advance it.",
    criteria: [
      "Substantial merit and national importance",
      "Well positioned to advance the endeavor",
      "Benefit of waiving the job-offer requirement",
    ],
    services: ["Business Plans", "Media PR Articles", "Scientific Publications"],
    cta: { label: "Build my NIW case", href: `${SITE}/business-plan/` },
  },
  {
    id: "e2-l1",
    tab: "E-2 / L-1",
    title: "A plan USCIS can say yes to.",
    intro:
      "Investor and intracompany-transfer visas live or die on a credible, compliant business plan.",
    criteria: [
      "Real, operating enterprise with a clear model",
      "Five-year financial projections and hiring plan",
      "Marginality test (E-2) and qualifying relationship (L-1)",
    ],
    services: ["Business Plans"],
    cta: { label: "Get my business plan", href: `${SITE}/business-plan/` },
  },
  {
    id: "academic",
    tab: "Academics & Researchers",
    title: "Turn your research into evidence.",
    intro:
      "For researchers and scientists, publications and citations are the backbone of a talent-based petition.",
    criteria: [
      "Peer-reviewed publications in indexed venues",
      "Citation record showing impact on your field",
      "Recognition of your work beyond your institution",
    ],
    services: ["Scientific Publications", "Citations", "Ebook"],
    cta: { label: "Grow my publication record", href: `${SITE}/scientific-publications/` },
  },
];

export const stats = [
  { value: 800, suffix: "+", label: "Media publications" },
  { value: 300, suffix: "+", label: "Scientific publications" },
  { value: 100, suffix: "+", label: "Business plans" },
  { value: 5, suffix: "+", label: "Years of experience" },
];

export const process = [
  { no: "I", title: "Free consultation", text: "A 30-minute call to understand your field, your visa category and your timeline." },
  { no: "II", title: "Strategy & profile", text: "We map your achievements to the evidence criteria and draft your professional narrative." },
  { no: "III", title: "Publish", text: "Articles go live in top outlets in as little as 3 days, with guaranteed coverage or your money back." },
  { no: "IV", title: "Evidence dossier", text: "You receive links, screenshots and documentation, ready for your attorney and petition." },
];

export const businessPlans = [
  {
    tag: "EB-2 NIW",
    text: "Whether applying alone or with a company, we deliver personalized plans with a compelling narrative and the essential data, clear and engaging for USCIS officers.",
  },
  {
    tag: "E-2",
    text: "Tailored to your venture, your E-2 plan outlines your vision, operations and financials, with full immigration compliance.",
  },
  {
    tag: "L-1",
    text: "We work closely with HR teams and executives to support seamless executive and specialized-knowledge transfers.",
  },
];

export const testimonials = [
  {
    quote:
      "I got media articles in 6 outlets for my O-1A visa, and it was approved. Really happy, I highly recommend their services.",
    name: "Janes Cooper",
    role: "Software Engineer",
    visa: "O-1A",
  },
  {
    quote:
      "I wanted to start an endeavor in the US with EB-2 NIW. I already had a successful business at home. Crimson helped me with the business plan and my I-140 was approved.",
    name: "Jackson Milo",
    role: "CEO, Flower Accent",
    visa: "EB-2 NIW",
  },
  {
    quote:
      "The biggest challenge of my E-2 application was a business plan USCIS would accept. CrimsonPR was a great help and I secured my E-2 visa.",
    name: "Preston Tanner",
    role: "Business Owner",
    visa: "E-2",
  },
];

// TODO(client): review FAQ answers before launch.
export const faqs = [
  {
    q: "How quickly can I get published?",
    a: "Most media placements go live within 3 business days of approving your article. Timelines for scientific journals depend on each journal's review process.",
  },
  {
    q: "Is coverage guaranteed?",
    a: "Yes. If we can't secure the agreed placement, you get your money back.",
  },
  {
    q: "Which visa categories do you support?",
    a: "We build evidence for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitions, as well as academic and talent-based visas.",
  },
  {
    q: "Will the articles count as evidence for USCIS?",
    a: "We focus on outlets and formats that are commonly submitted as evidence, such as published material about you in major or trade media. Your immigration attorney decides how to present it in your petition.",
  },
  {
    q: "Do you work with my immigration attorney?",
    a: "Yes. We regularly coordinate with attorneys so the articles, publications and business plan fit the overall petition strategy.",
  },
  {
    q: "Are you a law firm?",
    a: "No. The Crimson PR is a PR and publishing agency. We don't provide legal advice or represent you before USCIS.",
  },
];

export const posts = [
  {
    title: "Salman Shahid: The CMO Who Builds Empires",
    date: "Feb 2, 2026",
    img: "/assets/img/crimson/blog-salman-shahid.jpg",
    href: `${SITE}/2026/02/02/salman-shahid-the-cmo-who-builds-empires/`,
  },
  {
    title: "Saqib ur Rehman Is Building the Kashmir Premier League",
    date: "Feb 2, 2026",
    img: "/assets/img/crimson/blog-saqib-ur-rehman.png",
    href: `${SITE}/2026/02/02/saqib-ur-rehman-is-building-the-kashmir-premier-league/`,
  },
  {
    title: "Innovation and Leadership: An Exclusive Interview with Sarim Nadeem",
    date: "Feb 8, 2026",
    img: "/assets/img/crimson/blog-sarim-nadeem.webp",
    href: `${SITE}/2026/02/08/innovation-and-leadership-an-exclusive-interview-with-sarim-nadeem-founder-of-tech-and-e-commerce-ventures/`,
  },
];

export const blogUrl = `${SITE}/blog/`;
export const siteUrl = SITE;

/** rel for links that open in a new tab. */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
