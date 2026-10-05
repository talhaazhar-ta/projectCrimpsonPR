import CrimsonAudiences from "@/components/inner-pages/crimson-audiences"
import { audiencesHero } from "@/data/crimson-audiences"
import { jsonLdHtml } from "@/data/crimson-site"
import { crumbsLd, pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Who We Help – Founders, Startups, Executives and Creators",
  description: audiencesHero.lead,
  path: "/who-we-help",
})

export default function WhoWeHelpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(crumbsLd([{ name: "Who we help", path: "/who-we-help" }]))} />
      <CrimsonAudiences />
    </>
  )
}
