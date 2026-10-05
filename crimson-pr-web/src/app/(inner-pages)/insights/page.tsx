import CrimsonBlog from "@/components/inner-pages/crimson-blog"
import { blogHero, blogUrl, sortedPosts, postHref } from "@/data/crimson-blog"
import { siteUrl } from "@/data/crimson-site"
import { Metadata } from "next"

const title = "The Crimson Edit – Insights on PR, Media and Influence"
const description = blogHero.lead

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: blogUrl },
  openGraph: {
    type: "website",
    url: blogUrl,
    siteName: "The Crimson PR",
    title,
    description,
    images: [{ url: sortedPosts[0].img, alt: sortedPosts[0].imgAlt }],
  },
  twitter: { card: "summary_large_image", title, description },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The Crimson Edit",
    url: `${siteUrl}${blogUrl}`,
    publisher: { "@type": "Organization", name: "The Crimson PR", url: siteUrl },
    blogPost: sortedPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.date,
      url: `${siteUrl}${postHref(p.slug)}`,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${siteUrl}${blogUrl}` },
    ],
  },
]

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CrimsonBlog />
    </>
  )
}
