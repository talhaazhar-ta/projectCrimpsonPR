import CrimsonFaqs from "@/components/inner-pages/crimson-faqs"
import { siteUrl } from "@/data/crimson-home"
import { allFaqs } from "@/data/crimson-faqs"
import { Metadata } from "next"

const title = "FAQs – The Crimson PR"
const description =
  "Answers about media placements, scientific publications, pricing, timelines and working with your immigration attorney for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitions."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faqs" },
  openGraph: {
    type: "website",
    url: "/faqs",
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
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "FAQs", item: `${siteUrl}/faqs` },
    ],
  },
]

export default function FaqsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CrimsonFaqs />
    </>
  )
}
