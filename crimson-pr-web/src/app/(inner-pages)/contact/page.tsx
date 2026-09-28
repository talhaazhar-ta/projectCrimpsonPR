import CrimsonContact from "@/components/inner-pages/crimson-contact"
import { contact, siteUrl } from "@/data/crimson-home"
import { Metadata } from "next"

const title = "Contact – The Crimson PR"
const description =
  "Contact The Crimson PR about media placements, scientific publications, citations and business plans for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitions. The first consultation is free."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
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
    "@type": "ContactPage",
    name: "Contact The Crimson PR",
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: "The Crimson PR",
      url: siteUrl,
      email: contact.email,
      telephone: contact.phone,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: contact.email,
        telephone: contact.phone,
        availableLanguage: "English",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
    ],
  },
]

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CrimsonContact />
    </>
  )
}
