import CrimsonHome from "@/components/homes/crimson"
import { contact, jsonLdHtml, positioning, siteUrl } from "@/data/crimson-site"
import { OG_IMAGE } from "@/lib/seo"
import { Metadata } from "next"

// Absolute: the home page title is the full brand line, without the layout's " | The Crimson PR" suffix.
const title = "The Crimson PR – PR. Media. Influence. Growth."
const description =
  "A global PR and marketing studio helping brands, founders, executives and creators build visibility through media, influence, content and digital growth."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "The Crimson PR",
    title,
    description,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title, description },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Crimson PR",
  legalName: "CrimsonMark LLC",
  slogan: positioning,
  url: siteUrl,
  logo: `${siteUrl}/assets/img/crimson/logo/masthead.png`,
  email: contact.email,
  telephone: "+1-305-765-2189",
  sameAs: ["https://www.linkedin.com/company/the-crimson-pr"],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <CrimsonHome />
    </>
  )
}
