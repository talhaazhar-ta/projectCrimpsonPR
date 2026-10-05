import CrimsonServices from "@/components/inner-pages/crimson-services"
import { serviceHref, services, servicesHero } from "@/data/crimson-services"
import { jsonLdHtml, siteUrl } from "@/data/crimson-site"
import { crumbsLd, organization, pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Services – PR, Media, Influencer and Digital Marketing",
  description: servicesHero.lead,
  path: "/services",
})

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services from The Crimson PR",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.title, description: s.summary, url: `${siteUrl}${serviceHref(s.slug)}`, provider: organization },
    })),
  },
  crumbsLd([{ name: "What we do", path: "/services" }]),
]

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <CrimsonServices />
    </>
  )
}
