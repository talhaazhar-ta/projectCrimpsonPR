// Services of The Crimson PR. Every service page (/pr-agency, /influencer-marketing, ...) is built from this file.
// Edit copy here, not in components.
// Headlines, descriptions and service lists come from the rebrand brief. FAQs, card summaries and the whole
// Reputation Management entry were written for the site.
// TODO(client): review the FAQs and the Reputation Management copy.

export type Faq = { q: string; a: string };

export type ServiceVisual =
  | { kind: "headlines"; items: { tag: string; head: string }[] }
  | { kind: "phones"; labels: string[] }
  /** The phones with real videos in them (see crimson-videos.ts). */
  | { kind: "videos" }
  | { kind: "profile"; assets: string[] }
  | { kind: "deck" }
  | { kind: "funnel" };

export type Service = {
  slug: string;
  no: string;
  /** Short label for the nav, footer and cards. */
  navLabel: string;
  title: string;
  headline: string;
  /** One line for service cards. */
  summary: string;
  description: string[];
  itemsLabel?: string;
  items: string[];
  groups?: { title: string; text: string }[];
  audienceLabel?: string;
  audience?: string[];
  platforms?: string[];
  diagram?: "pipeline";
  /** Drawing shown in the page hero (see ServiceVisual). */
  visual: ServiceVisual;
  /** Main call to action on the service page. */
  cta: string;
  /** Link label used where the service is teased on other pages. */
  exploreLabel: string;
  /** Preselected option on the contact form. */
  contactId: string;
  metaTitle: string;
  metaDescription: string;
  faqs: Faq[];
  related: string[];
  disclaimer?: string;
};

export const visaDisclaimer =
  "Media visibility is not a guarantee of immigration approval. Immigration eligibility and legal strategy should be reviewed with a qualified immigration attorney.";

export const funnelSteps = ["Awareness", "Engagement", "Leads", "Conversions", "Growth"];
export const pipelineSteps = ["Microphone", "Camera", "Recording", "Editing", "Distribution", "Audience"];

export const services: Service[] = [
  {
    slug: "pr-agency",
    visual: { kind: "headlines", items: [
      { tag: "Founder feature", head: "The founder turning expertise into attention" },
      { tag: "Announcement", head: "A launch told as a story worth covering" },
      { tag: "Interview", head: "An executive on where the industry goes next" },
    ] },
    no: "01",
    navLabel: "PR & Media Relations",
    title: "PR & Media Relations",
    headline: "Turn your story into a story worth covering.",
    summary: "Strategic PR campaigns that connect brands, founders and executives with relevant media.",
    description: [
      "We develop strategic PR campaigns that connect brands, founders and executives with relevant media across industries and markets.",
    ],
    items: [
      "Media relations", "Digital PR", "Press releases", "Founder features", "Executive interviews", "Thought leadership",
      "Brand announcements", "Product launches", "Corporate communications", "Media pitching", "Reputation building",
      "International media outreach",
    ],
    cta: "Get media strategy",
    exploreLabel: "Explore PR",
    contactId: "pr-media",
    metaTitle: "PR Agency for Brands, Founders and Executives",
    metaDescription:
      "PR and media relations from The Crimson PR: digital PR, press releases, founder features, executive interviews and international media outreach.",
    faqs: [
      { q: "How do you decide which media to approach?", a: "We start from your audience and your goal, then build a list of outlets and journalists whose readers match. The list is agreed with you before any outreach begins." },
      { q: "Do you write the press material?", a: "Yes. Press releases, pitches, founder features and briefing notes are written by our team and approved by you before they go out." },
      { q: "Can PR be combined with your other services?", a: "Yes, and it usually works better that way. Coverage travels further when it is supported by LinkedIn, social content, creators and paid distribution." },
    ],
    related: ["reputation-management", "personal-branding", "ai-pr"],
  },
  {
    slug: "influencer-marketing",
    visual: { kind: "videos" },
    no: "02",
    navLabel: "Influencer Marketing",
    title: "Influencer Marketing",
    headline: "The right creator can change the conversation.",
    summary: "Creators whose audience, credibility and content style fit your objectives.",
    description: [
      "We connect brands with creators whose audiences, credibility and content style align with their objectives.",
    ],
    items: [
      "Influencer discovery", "Creator selection", "Campaign strategy", "Influencer outreach", "Negotiation", "Campaign management",
      "Product seeding", "Sponsored content", "Reels", "TikTok campaigns", "YouTube integrations", "Brand ambassadors",
      "UGC campaigns", "Influencer reporting",
    ],
    platforms: ["Instagram", "TikTok", "YouTube", "LinkedIn"],
    cta: "Build a creator campaign",
    exploreLabel: "Build an influencer campaign",
    contactId: "influencer-marketing",
    metaTitle: "Influencer Marketing Agency for Creator Campaigns",
    metaDescription:
      "Influencer marketing from The Crimson PR: creator discovery, outreach, negotiation, campaign management and reporting across Instagram, TikTok, YouTube and LinkedIn.",
    faqs: [
      { q: "How do you choose creators?", a: "We look at audience fit, credibility and content style before follower count. You see the shortlist and the reasoning, and you approve every creator." },
      { q: "Do you handle contracts and negotiation?", a: "Yes. Outreach, negotiation, briefs, approvals and delivery are managed by our team from start to finish." },
      { q: "How is a campaign reported?", a: "Each campaign ends with a report covering the content delivered and how it performed against the goals agreed at the start." },
    ],
    related: ["social-media-marketing", "content-production", "performance-marketing"],
  },
  {
    slug: "social-media-marketing",
    visual: { kind: "phones", labels: ["Reels", "Short-form", "Stories"] },
    no: "03",
    navLabel: "Social Media Marketing",
    title: "Social Media Marketing",
    headline: "Don't just post. Build a presence.",
    summary: "Strategy, content and community that turn social channels into brand assets.",
    description: ["We turn social channels into strategic brand assets."],
    items: [
      "Social media strategy", "Content calendars", "Copywriting", "Creative direction", "Reels", "Short-form video",
      "Community management", "Social campaigns", "Brand storytelling", "Trend-led content", "Analytics", "Growth strategy",
    ],
    platforms: ["Instagram", "TikTok", "LinkedIn", "Facebook", "YouTube", "X"],
    cta: "Build my social presence",
    exploreLabel: "Build my social presence",
    contactId: "social-media",
    metaTitle: "Social Media Marketing Agency",
    metaDescription:
      "Social media marketing from The Crimson PR: strategy, content calendars, short-form video, community management and analytics across every major platform.",
    faqs: [
      { q: "Which platforms should we be on?", a: "The ones your audience already uses. We recommend a small number of channels done well over a presence everywhere." },
      { q: "Do you create the content or only plan it?", a: "Both. We can plan, write, design, film and publish, or support your in-house team with strategy and creative direction." },
      { q: "Do you manage comments and messages?", a: "Yes. Community management can be part of the engagement, with response guidelines agreed in advance." },
    ],
    related: ["content-production", "influencer-marketing", "performance-marketing"],
  },
  {
    slug: "performance-marketing",
    visual: { kind: "funnel" },
    no: "04",
    navLabel: "Performance Advertising",
    title: "Performance Marketing",
    headline: "Attention is good. Conversion is better.",
    summary: "Paid media built on creative, targeting, testing and analytics.",
    description: [
      "We combine creative, targeting, testing and analytics to turn paid media into measurable growth.",
    ],
    items: [
      "Meta Ads", "Google Ads", "LinkedIn Ads", "Lead generation", "Conversion campaigns", "Retargeting",
      "Campaign optimization", "Creative testing", "Audience segmentation", "Landing-page strategy", "Conversion tracking",
      "Performance reporting",
    ],
    cta: "Scale my growth",
    exploreLabel: "Scale with performance marketing",
    contactId: "performance-marketing",
    metaTitle: "Performance Marketing and Paid Advertising",
    metaDescription:
      "Performance marketing from The Crimson PR: Meta, Google and LinkedIn Ads, lead generation, retargeting, creative testing, conversion tracking and reporting.",
    faqs: [
      { q: "Which ad platforms do you work with?", a: "Meta, Google and LinkedIn. The mix depends on where your buyers are and what you are selling." },
      { q: "Is the media budget separate from your fee?", a: "Yes. Ad spend is paid to the platforms from your own ad accounts, so you keep ownership of the accounts and the data." },
      { q: "How do we know it is working?", a: "Conversion tracking is set up before launch, and you receive regular reports against the targets we agreed." },
    ],
    related: ["social-media-marketing", "content-production", "linkedin-optimization"],
  },
  {
    slug: "linkedin-optimization",
    visual: { kind: "profile", assets: ["Profile strategy", "Content system", "Thought leadership"] },
    no: "05",
    navLabel: "LinkedIn Optimization",
    title: "LinkedIn & Executive Positioning",
    headline: "Turn your LinkedIn into an authority platform.",
    summary: "Profiles, content systems and thought leadership for people who lead.",
    description: [
      "Your LinkedIn profile is more than a CV. It is your public professional reputation.",
      "We transform LinkedIn profiles into strategic personal-branding assets.",
    ],
    audienceLabel: "For",
    audience: ["CEOs", "Founders", "Executives", "Consultants", "Investors", "Professionals", "Technology leaders", "AI leaders"],
    items: [],
    groups: [
      { title: "Profile strategy", text: "Headline, About section, experience and positioning." },
      { title: "Personal branding", text: "Define your expertise, voice and authority." },
      { title: "Content strategy", text: "Develop a consistent content system." },
      { title: "Thought leadership", text: "Turn knowledge and experience into high-value content." },
      { title: "LinkedIn growth", text: "Build visibility, engagement and relevant professional connections." },
    ],
    cta: "Optimize my profile",
    exploreLabel: "Optimize my LinkedIn",
    contactId: "linkedin",
    metaTitle: "LinkedIn Optimization and Executive Positioning",
    metaDescription:
      "LinkedIn optimization from The Crimson PR: profile strategy, personal branding, content systems and thought leadership for CEOs, founders and executives.",
    faqs: [
      { q: "Do you write posts in my voice?", a: "Yes. We interview you, learn how you speak and think, and draft content that you review before anything is published." },
      { q: "Is this only for CEOs?", a: "No. Founders, consultants, investors and senior professionals all benefit from a profile that states clearly what they are known for." },
      { q: "Do you need access to my account?", a: "Not necessarily. Many clients publish the content themselves. If you prefer us to publish, we agree the access and approval steps first." },
    ],
    related: ["personal-branding", "pr-agency", "content-production"],
  },
  {
    slug: "personal-branding",
    visual: { kind: "profile", assets: ["Media bio", "Press kit", "Speaking profile"] },
    no: "06",
    navLabel: "Personal Branding",
    title: "Personal Branding",
    headline: "Build the person behind the brand.",
    summary: "Strategic personal brands for founders, executives and experts.",
    description: [
      "People buy from brands they recognize, and trust people they remember.",
      "We build strategic personal brands for founders, executives, experts and public-facing professionals.",
    ],
    items: [
      "Positioning", "Personal brand strategy", "Founder storytelling", "Thought leadership", "Media positioning", "LinkedIn",
      "Social media", "Speaking profile", "Media bio", "Press kit", "Executive profile", "Content strategy",
    ],
    cta: "Build my personal brand",
    exploreLabel: "Build my personal brand",
    contactId: "personal-branding",
    metaTitle: "Personal Branding for Founders and Executives",
    metaDescription:
      "Personal branding from The Crimson PR: positioning, founder storytelling, media bio, press kit, speaking profile and content strategy.",
    faqs: [
      { q: "Where does a personal brand start?", a: "With positioning: what you want to be known for, by whom, and why you are credible on it. Everything else follows from that." },
      { q: "What do I receive?", a: "Typically a positioning document, a media bio, a press kit and a content plan, plus the media and LinkedIn work that puts them to use." },
      { q: "I am not comfortable in the spotlight. Is this for me?", a: "Yes. A personal brand can be built on your expertise and your writing. We shape it around what you are comfortable with." },
    ],
    related: ["linkedin-optimization", "pr-agency", "podcast-production"],
  },
  {
    slug: "podcast-production",
    visual: { kind: "deck" },
    no: "07",
    navLabel: "Podcast Production",
    title: "Podcasts & Media Production",
    headline: "Your ideas deserve a platform.",
    summary: "Podcasts and video-led media properties, from concept to audience.",
    description: [
      "We develop podcasts and video-led media properties for brands, founders and organizations.",
    ],
    items: [
      "Podcast concept development", "Show naming", "Branding", "Studio production", "Video podcasts", "Audio production",
      "Guest booking", "Interview preparation", "Recording", "Editing", "Short-form clips", "Reels", "YouTube publishing",
      "Distribution strategy", "Podcast PR", "Guest promotion",
    ],
    diagram: "pipeline",
    cta: "Create my podcast",
    exploreLabel: "Create a podcast",
    contactId: "podcast",
    metaTitle: "Podcast Production for Brands and Founders",
    metaDescription:
      "Podcast production from The Crimson PR: concept, branding, recording, editing, short-form clips, YouTube publishing, distribution and podcast PR.",
    faqs: [
      { q: "We have never made a podcast. Where do we begin?", a: "With the concept: who the show is for, what it promises and how it serves your goals. Name, format and branding come out of that." },
      { q: "Is it audio only?", a: "No. We produce video podcasts as well, and cut each episode into short clips for social channels and YouTube." },
      { q: "Can you help find guests and listeners?", a: "Yes. Guest booking, interview preparation, distribution and podcast PR are part of the service." },
    ],
    related: ["content-production", "personal-branding", "social-media-marketing"],
  },
  {
    slug: "content-production",
    visual: { kind: "phones", labels: ["Brand film", "Reel", "Interview"] },
    no: "08",
    navLabel: "Content & Video",
    title: "Content Studio",
    headline: "Stories made for the way people consume media now.",
    summary: "Video, photography, design and writing built for attention and distribution.",
    description: [
      "From a founder interview to a 30-second Reel, we develop content designed for attention and distribution.",
    ],
    items: [
      "Video production", "Reels", "TikTok", "YouTube", "Founder interviews", "Brand films", "Social content", "Photography",
      "Editorial content", "Graphic design", "Copywriting", "Short-form content", "Long-form content",
    ],
    cta: "Create content",
    exploreLabel: "Create content",
    contactId: "content-production",
    metaTitle: "Content and Video Production Studio",
    metaDescription:
      "Content production from The Crimson PR: video, Reels, founder interviews, brand films, photography, graphic design and copywriting.",
    faqs: [
      { q: "Do you handle a project end to end?", a: "Yes. Concept, scripting, production, editing and the cut-downs for each channel can all sit with our team." },
      { q: "Can one shoot produce content for several channels?", a: "That is how we plan it. A single interview can become a long-form video, short clips, quotes, an article and LinkedIn posts." },
      { q: "Do you only make video?", a: "No. Photography, design, editorial writing and copywriting are part of the studio as well." },
    ],
    related: ["podcast-production", "social-media-marketing", "influencer-marketing"],
  },
  {
    slug: "reputation-management",
    visual: { kind: "headlines", items: [
      { tag: "Audit", head: "What people find when they look you up" },
      { tag: "Messaging", head: "One story, told the same way everywhere" },
      { tag: "Monitoring", head: "Knowing what is said, as it is said" },
    ] },
    no: "09",
    navLabel: "Reputation Management",
    title: "Reputation Management",
    headline: "Protect and strengthen what people find when they look you up.",
    summary: "A consistent, credible public record across media, search and social.",
    description: [
      "Your reputation is formed by what people read, hear and find about you. We help brands, founders and executives build a consistent and credible public record.",
      "The work combines media relations, corporate communications and owned content, so the story told about you is accurate and current.",
    ],
    items: [
      "Reputation audit", "Messaging and positioning", "Corporate communications", "Proactive media relations", "Executive profiling",
      "Thought leadership", "Owned content", "Media monitoring", "Issue preparation", "Reporting",
    ],
    cta: "Start a project",
    exploreLabel: "Explore reputation management",
    contactId: "pr-media",
    metaTitle: "Reputation Management for Brands and Executives",
    metaDescription:
      "Reputation management from The Crimson PR: audits, messaging, corporate communications, proactive media relations and monitoring.",
    faqs: [
      { q: "What does a reputation audit cover?", a: "How you appear today in search results, media coverage and social channels, and where that differs from how you want to be seen." },
      { q: "Can you remove negative coverage?", a: "No one can promise that. What we can do is build accurate, credible and current coverage and content, so the full picture is easy to find." },
      { q: "Is this a one-off project or ongoing work?", a: "It can start as an audit and a plan. Reputation is maintained over time, so most clients continue with ongoing communications." },
    ],
    related: ["pr-agency", "personal-branding", "linkedin-optimization"],
  },
  {
    slug: "media-for-visa",
    visual: { kind: "profile", assets: ["Features", "Interviews", "Thought leadership"] },
    no: "10",
    navLabel: "Media for Visa & Immigration",
    title: "Media for Visa & Immigration",
    headline: "Build the public profile behind your professional story.",
    summary: "A specialist service: media strategy and visibility for extraordinary-ability applicants.",
    description: [
      "For professionals, founders, executives and extraordinary-ability applicants seeking strategic media visibility as part of their broader professional profile.",
      "We provide media strategy and visibility support for applicants pursuing the categories listed here.",
    ],
    audienceLabel: "Categories",
    audience: ["O-1", "EB-1", "EB-2 NIW", "E-2", "L-1", "U.S. Golden Visa and investor or business-related opportunities, where applicable"],
    items: [
      "Media strategy", "Professional profile positioning", "Founder and executive features", "Thought leadership",
      "Interview opportunities", "Media placements", "Editorial storytelling", "Press releases",
      "Professional visibility campaigns", "International media strategy",
    ],
    cta: "Discuss my media strategy",
    exploreLabel: "Explore visa media services",
    contactId: "visa-media",
    metaTitle: "Media Visibility for Visa and Immigration Applicants",
    metaDescription:
      "Media strategy and professional visibility for O-1, EB-1, EB-2 NIW, E-2 and L-1 applicants. A media service, not legal advice.",
    faqs: [
      { q: "Does media coverage guarantee visa approval?", a: "No. Media visibility is not a guarantee of immigration approval. Eligibility and legal strategy should be reviewed with a qualified immigration attorney." },
      { q: "Are you an immigration law firm?", a: "No. The Crimson PR is a media and marketing partner. We do not provide legal advice, and we work alongside the attorney you choose." },
      { q: "What do I receive at the end?", a: "A record of the work published, with links and screenshots, which you and your attorney can decide how to use." },
    ],
    related: ["pr-agency", "personal-branding", "linkedin-optimization"],
    disclaimer: visaDisclaimer,
  },
  {
    slug: "ai-pr",
    visual: { kind: "headlines", items: [
      { tag: "Founder PR", head: "The founder explaining what the model actually does" },
      { tag: "Product launch", head: "A launch that technology media can follow" },
      { tag: "Thought leadership", head: "Where the industry goes next, in plain language" },
    ] },
    no: "11",
    navLabel: "AI & Technology PR",
    title: "AI & Technology PR",
    headline: "Making the people building the future visible.",
    summary: "Authority for AI founders, startups, SaaS companies and technology leaders.",
    description: [
      "AI and technology companies need more than traditional PR.",
      "We help AI founders, startups, SaaS companies and technology leaders build authority.",
    ],
    itemsLabel: "Through",
    items: [
      "Founder PR", "Product launches", "AI media", "Technology publications", "Thought leadership", "LinkedIn", "Podcasts",
      "Influencer campaigns", "Social media", "Investor visibility", "Executive positioning", "Content strategy",
    ],
    cta: "Launch your AI brand",
    exploreLabel: "Launch your AI brand",
    contactId: "ai-tech-pr",
    metaTitle: "AI and Technology PR for Founders and Startups",
    metaDescription:
      "AI and technology PR from The Crimson PR: founder PR, product launches, technology media, thought leadership and investor visibility.",
    faqs: [
      { q: "Our product is technical. Can you explain it to a wider audience?", a: "That is the core of the work. We turn complex products into stories that journalists, buyers and investors can follow without losing accuracy." },
      { q: "We are pre-launch. Is it too early for PR?", a: "Not for preparation. Positioning, founder profile and launch plan are best done before you have news to announce." },
      { q: "Do you only do media coverage?", a: "No. For technology companies we usually combine media with LinkedIn, podcasts, creators and content." },
    ],
    related: ["pr-agency", "linkedin-optimization", "podcast-production"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceHref = (slug: string) => `/${slug}`;
export const contactHref = (contactId: string) => `/contact?service=${contactId}`;

/** Previous and next service in list order, wrapping around. */
export function serviceNeighbours(slug: string) {
  const i = services.findIndex((s) => s.slug === slug);
  const n = services.length;
  return { prev: services[(i - 1 + n) % n], next: services[(i + 1) % n] };
}

export const servicesHero = {
  kicker: "What we do",
  title: "One studio. Every layer of visibility.",
  lead:
    "Your audience doesn't live in one channel, and neither should your marketing. We combine PR, media, creators, social, advertising and personal branding into integrated visibility systems designed around your goals.",
};

export const servicesCta = {
  kicker: "Not sure where to start?",
  title: "Tell us what you are trying to make visible",
  text: "We will recommend the right combination of PR, media, creators, content and digital marketing.",
};

// Earlier services, still offered to visa and immigration applicants. Shown only on /media-for-visa.
export const legacyVisaServices = {
  id: "applicant-services",
  title: "Also available for applicants",
  text: "Alongside media visibility, we continue to offer these services to applicants and researchers. Ask us about them when you get in touch.",
  items: [
    { title: "Scientific publications", text: "Support to publish your research in indexed journals and conferences." },
    { title: "Citations", text: "Visibility for your published work across Google Scholar and Semantic Scholar." },
    { title: "Business plans", text: "Business plans for EB-2 NIW, E-2 and L-1, with a clear narrative and sound financials." },
    { title: "Ebook", text: "A professionally written and edited ebook in your field." },
  ],
};
