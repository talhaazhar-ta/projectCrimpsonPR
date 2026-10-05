import { notFound } from "next/navigation"
import PostDetail from "@/components/inner-pages/crimson-blog/PostDetail"
import { blogPosts, blogUrl, getPost, postHref } from "@/data/crimson-blog"
import { siteUrl } from "@/data/crimson-site"
import { Metadata } from "next"

type Params = { slug: string }

// Only the known stories exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: postHref(post.slug) },
    openGraph: {
      type: "article",
      url: postHref(post.slug),
      siteName: "The Crimson PR",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [{ url: post.img, alt: post.imgAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      image: `${siteUrl}${post.img}`,
      mainEntityOfPage: `${siteUrl}${postHref(post.slug)}`,
      author: { "@type": "Organization", name: "The Crimson PR" },
      publisher: { "@type": "Organization", name: "The Crimson PR", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${siteUrl}${blogUrl}` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}${postHref(post.slug)}` },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PostDetail post={post} />
    </>
  )
}
