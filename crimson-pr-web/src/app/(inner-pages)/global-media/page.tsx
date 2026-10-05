import CrimsonMedia from "@/components/inner-pages/crimson-media"
import { mediaHero } from "@/data/crimson-media"
import { jsonLdHtml } from "@/data/crimson-site"
import { crumbsLd, pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Global Media Network – 3,000+ Media Outlets",
  description: mediaHero.lead,
  path: "/global-media",
})

export default function GlobalMediaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(crumbsLd([{ name: "Media network", path: "/global-media" }]))} />
      <CrimsonMedia />
    </>
  )
}
