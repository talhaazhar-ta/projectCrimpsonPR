// Copy for /insights ("The Crimson Edit") and /insights/[slug]. Post text comes from the original
// WordPress posts (short excerpts that point to the full feature on Grit Daily).

import { asset } from "@/lib/asset";
import { founderProfiles } from "./crimson-founders";

export type BlogPost = {
  slug: string;
  title: string;
  /** ISO date, used for sorting and structured data. */
  date: string;
  displayDate: string;
  category: string;
  img: string;
  imgAlt: string;
  /** Plain-text summary for cards and meta descriptions. */
  excerpt: string;
  /** Headline of the original feature, shown under the page title. */
  subtitle?: string;
  body: string[];
  /** Full feature elsewhere. Missing when the complete story is published here. `url` is missing where the original page did not link to it. */
  source?: { name: string; url?: string };
  /** The subject is not a Crimson client: keep this story out of "Client features". */
  independent?: boolean;
};

export const blogHero = {
  kicker: "Insights",
  title: "The Crimson Edit",
  lead: "Notes on PR, influence, personal brand and the media, with profiles of the founders, executives and specialists shaping business and AI.",
};

export const blogCta = {
  kicker: "PR. Media. Influence. Growth.",
  title: "Want your own story told?",
  text: "Tell us what you're building, launching or trying to make visible. We will suggest the right media and channels.",
};

// The seven sections of The Crimson Edit. A section only shows once it has a post.
export const editCategories = [
  { name: "PR", text: "Media strategy, reputation and communications." },
  { name: "Influence", text: "Creators, influencer marketing and digital culture." },
  { name: "Business", text: "Founders, companies and growth." },
  { name: "AI", text: "AI, technology and the future of marketing." },
  { name: "Personal Brand", text: "LinkedIn, executive visibility and thought leadership." },
  { name: "Media", text: "Industry trends and global media." },
  { name: "Immigration Visibility", text: "Professional visibility and media strategy for immigration-related profiles." },
];

export const blogPosts: BlogPost[] = [
  ...founderProfiles,
  {
    slug: "innovation-and-leadership-an-exclusive-interview-with-sarim-nadeem-founder-of-tech-and-e-commerce-ventures",
    title: "Innovation and Leadership: An Exclusive Interview with Sarim Nadeem",
    date: "2026-02-08",
    displayDate: "February 8, 2026",
    category: "Media",
    img: asset("/assets/img/crimson/blog-sarim-nadeem.webp"),
    imgAlt: "Sarim Nadeem, founder of tech and e-commerce ventures",
    excerpt:
      "An interview with Sarim Nadeem, founder of a tech company, an e-commerce logistics business, the Omni-Channel platform PixelOne and the cable brand Connect With Taar.",
    subtitle: "Innovation and Leadership: An Exclusive Interview with Sarim Nadeem, Founder of Tech and E-Commerce Ventures",
    body: [
      "I had the pleasure of interviewing Sarim Nadeem, founder of multiple startups, including a tech company, e-commerce logistics, an Omni-Channel platform called PixelOne, and a phone cable manufacturing brand called Connect With Taar. Sarim’s diverse 15-year career has been full of leadership, bringing together great teams and developing amazing products around the IT sector.",
      "He started his career as a freelancer during university and very quickly developed that into an IT services company of more than 20 people in just 3 years. He also started a Print on Demand business where customers would place customized t-shirt orders online and get them delivered to their doorstep. Later, he developed several SaaS-based products, and among them Omni-Channel was the most prominent. Sarim then launched 3PL services for Amazon, eBay and Shopify sellers, which is now expanding in the UAE, the UK and the US. He also owns a phone cable manufacturing facility where his brand is sold globally via e-commerce.",
    ],
    // TODO(client): the original page did not link to the Grit Daily article.
    source: { name: "Grit Daily" },
  },
  {
    slug: "salman-shahid-the-cmo-who-builds-empires",
    title: "Salman Shahid: The CMO Who Builds Empires",
    date: "2026-02-02",
    displayDate: "February 2, 2026",
    category: "Media",
    img: asset("/assets/img/crimson/blog-salman-shahid.jpg"),
    imgAlt: "Salman Shahid, chief marketing officer at DevBatch",
    excerpt:
      "Boardrooms, bazaars and the art of the perfect tea: the CMO of a $2.1 million AI-powered digital agency on closing deals before noon and building cardboard castles with his kids.",
    subtitle: "Boardrooms, Bazaars, and the Art of the Perfect Tea",
    body: [
      "Salman Shahid closes million-dollar deals before noon and haggles for mangoes by dusk. “Bazaar vendors don’t care about your title; they’ll out-negotiate you in seconds,” he chuckles. As CMO of DevBatch, a $2.1 million AI-powered digital agency, Salman thrives in chaos, spotting opportunity where others see clutter. But ask him about his proudest achievement, and he won’t cite market dominance or revenue charts. Instead, he’ll grin and describe weekends spent building cardboard castles with his kids, proof that imagination belongs as much in homes as in boardrooms.",
      "“No algorithms, no AI, just glue sticks and imagination,” he says. His wife, Dr. Ayesha Shahid, a pediatrician and self-appointed “Chief Sanity Officer,” keeps his engineering ambitions in check. “Last month, I tried adding a drawbridge to their fort. Ayesha handed me a juice box and said, ‘Stick to your day job.’”",
    ],
    // TODO(client): the original page did not link to the Grit Daily article.
    source: { name: "Grit Daily" },
  },
  {
    slug: "saqib-ur-rehman-is-building-the-kashmir-premier-league",
    title: "Saqib ur Rehman Is Building the Kashmir Premier League",
    date: "2026-02-02",
    displayDate: "February 2, 2026",
    category: "Media",
    img: asset("/assets/img/crimson/blog-saqib-ur-rehman.png"),
    imgAlt: "Saqib ur Rehman, sports branding entrepreneur",
    excerpt:
      "How an award-winning sports branding entrepreneur turned the Kashmir Premier League into a commercial success and a vehicle for regional identity.",
    subtitle: "Saqib ur Rehman Is Building the Kashmir Premier League and Redefining Sports Entrepreneurship in Pakistan",
    body: [
      "Saqib ur Rehman, an award-winning entrepreneur in the field of sports branding, has redefined how sports leagues are branded and marketed in South Asia. Drawing inspiration from global models like the NBA and IPL, he introduced original concepts that merged entertainment, sponsorship innovation and cultural branding into the Kashmir Premier League (KPL).",
      "Unlike traditional cricket tournaments, his strategies positioned the KPL as both a commercial success and a vehicle for regional identity, generating millions in revenue and international visibility. This pioneering approach marks him as a leading sports marketing entrepreneur whose work bridges business growth with social impact.",
    ],
    source: { name: "Grit Daily", url: "https://gritdaily.com/saqib-ur-rehman-redefining-sports-entrepreneurship/" },
  },
  {
    slug: "aviation-architecture-in-us",
    title: "Aviation Architecture in US",
    date: "2026-02-02",
    displayDate: "February 2, 2026",
    category: "Media",
    img: asset("/assets/img/crimson/blog-roberto-moraga.jpg"),
    imgAlt: "Aviation architecture project by Roberto Moraga Guerrero",
    excerpt:
      "The work of Roberto Moraga Guerrero, and how American architecture is folding technology, sustainability metrics and human-centered design into one data-driven discipline.",
    subtitle: "Innovating Aviation Architecture in the U.S.: The Work of Roberto Moraga Guerrero",
    body: [
      "In an era defined by acceleration, connectivity and intelligent systems, architectural practice in the United States is undergoing a fundamental transformation. No longer limited to the coordination of form and function, contemporary architecture increasingly integrates advanced technology, sustainability metrics and human-centered experience into a unified, data-driven discipline.",
    ],
    source: { name: "Grit Daily", url: "https://gritdaily.com/aviation-architecture-in-us-roberto-moraga-guerrero/" },
  },
];

// Newest first; same-day posts keep the order above.
export const sortedPosts = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

// Stories about actual clients, for the "Client features" section on /our-work.
export const clientFeatures = sortedPosts.filter((p) => !p.independent);

// In the order of editCategories, limited to sections that have at least one post.
export const blogCategories = editCategories.map((c) => c.name).filter((name) => blogPosts.some((p) => p.category === name));

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const blogUrl = "/insights";
export const postHref = (slug: string) => `${blogUrl}/${slug}`;

/** The two posts after this one in date order, wrapping around (never the post itself). */
export function relatedPosts(slug: string, count = 3) {
  const i = sortedPosts.findIndex((p) => p.slug === slug);
  const rest = i < 0 ? sortedPosts : [...sortedPosts.slice(i + 1), ...sortedPosts.slice(0, i)];
  return rest.slice(0, count);
}
