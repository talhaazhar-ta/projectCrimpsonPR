import CrimsonWork from "@/components/inner-pages/crimson-work"
import { workHero } from "@/data/crimson-work"
import { jsonLdHtml } from "@/data/crimson-site"
import { crumbsLd, pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Our Work – Campaigns and Client Features",
  description: workHero.lead,
  path: "/our-work",
})

export default function OurWorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(crumbsLd([{ name: "Our work", path: "/our-work" }]))} />
      <CrimsonWork />
    </>
  )
}
