import CrimsonHome from "@/components/homes/crimson"
import { contact, siteUrl } from "@/data/crimson-home"
import { Metadata } from "next"

const title = "The Crimson PR – PR for Immigration, Visa, Academia, Scientific Publications, Business Plans"
const description =
  "Strategic media placements, scientific publications and USCIS-ready business plans for EB-1, O-1, EB-2 NIW, E-2 and L-1 petitioners. Get published in top outlets in 3 days."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "The Crimson PR",
    title,
    description,
    images: [{ url: "/assets/img/crimson/logos-pub.png", width: 576, height: 403, alt: "News outlets featuring The Crimson PR clients" }],
  },
  twitter: { card: "summary_large_image", title, description },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Crimson PR",
  legalName: "CrimsonMark LLC",
  url: siteUrl,
  logo: `${siteUrl}/assets/img/crimson/logo-new-sm.png`,
  email: contact.email,
  telephone: "+1-305-765-2189",
  sameAs: ["https://www.linkedin.com/company/the-crimson-pr"],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CrimsonHome />
    </>
  )
}
