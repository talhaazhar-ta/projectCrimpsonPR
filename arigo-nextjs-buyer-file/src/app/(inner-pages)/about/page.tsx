import CrimsonAbout from "@/components/inner-pages/crimson-about"
import { contact, siteUrl } from "@/data/crimson-home"
import { Metadata } from "next"

const title = "About The Crimson PR – PR for Visa Petitioners and Researchers"
const description =
  "The Crimson PR builds media coverage, scientific publications and business plans for O-1, EB-1, EB-2 NIW, E-2 and L-1 petitioners, PhD students and professionals."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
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
    "@type": "AboutPage",
    name: "About The Crimson PR",
    url: `${siteUrl}/about`,
    about: {
      "@type": "Organization",
      name: "The Crimson PR",
      legalName: "CrimsonMark LLC",
      url: siteUrl,
      email: contact.email,
      telephone: contact.phone,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
    ],
  },
]

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CrimsonAbout />
    </>
  )
}
