import CrimsonAbout from "@/components/inner-pages/crimson-about"
import { contact, siteUrl } from "@/data/crimson-site"
import { Metadata } from "next"

const title = "About – A Global PR and Marketing Studio"
const description =
  "The Crimson PR is a global PR and marketing studio built around one idea: visibility creates opportunity. PR, media, influence, content and digital for founders, companies and creators."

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
