import CrimsonServices from "@/components/inner-pages/crimson-services"
import { siteUrl } from "@/data/crimson-home"
import { serviceDetails } from "@/data/crimson-services"
import { Metadata } from "next"

const title = "Services – Media PR, Publications, Citations and Business Plans"
const description =
  "Media PR articles, scientific publications, citations, business plans, influencer marketing and ebooks for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitioners and researchers."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/service" },
  openGraph: {
    type: "website",
    url: "/service",
    siteName: "The Crimson PR",
    title,
    description,
    images: [{ url: "/assets/img/crimson/logos-pub.png", width: 576, height: 403, alt: "News outlets featuring The Crimson PR clients" }],
  },
  twitter: { card: "summary_large_image", title, description },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services from The Crimson PR",
    itemListElement: serviceDetails.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.intro[0],
        url: `${siteUrl}/service#${s.id}`,
        provider: { "@type": "Organization", name: "The Crimson PR", url: siteUrl },
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Service", item: `${siteUrl}/service` },
    ],
  },
]

export default function ServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CrimsonServices />
    </>
  )
}
