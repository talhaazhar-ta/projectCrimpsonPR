import type { Metadata } from "next";
import { siteUrl } from "@/data/crimson-site";

/** The share card: the masthead on ivory. */
export const OG_IMAGE = { url: "/assets/img/crimson/logo/og-image.png", width: 1200, height: 630, alt: "The Crimson PR" };

/** Title, description, canonical and social cards for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "The Crimson PR", title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** BreadcrumbList JSON-LD. Home is added for you; pass the pages after it. */
export function crumbsLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${siteUrl}${t.path}`,
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export const organization = { "@type": "Organization", name: "The Crimson PR", url: siteUrl };
