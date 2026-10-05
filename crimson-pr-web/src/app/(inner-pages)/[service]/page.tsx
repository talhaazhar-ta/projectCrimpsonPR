import { notFound } from "next/navigation"
import type { Metadata } from "next"
import CrimsonService from "@/components/inner-pages/crimson-service"
import { getService, serviceHref, services } from "@/data/crimson-services"
import { jsonLdHtml, siteUrl } from "@/data/crimson-site"
import { crumbsLd, faqLd, organization, pageMeta } from "@/lib/seo"

type Params = { service: string }

// One page per entry in crimson-services.ts; any other top-level path is a 404.
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ service: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const s = getService((await params).service)
  if (!s) return {}
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: serviceHref(s.slug) })
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const s = getService((await params).service)
  if (!s) notFound()

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      serviceType: s.navLabel,
      description: s.metaDescription,
      url: `${siteUrl}${serviceHref(s.slug)}`,
      provider: organization,
    },
    faqLd(s.faqs),
    crumbsLd([{ name: "What we do", path: "/services" }, { name: s.navLabel, path: serviceHref(s.slug) }]),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <CrimsonService service={s} />
    </>
  )
}
