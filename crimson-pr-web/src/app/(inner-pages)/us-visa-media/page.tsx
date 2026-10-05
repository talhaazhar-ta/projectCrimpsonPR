import CrimsonUsVisa from "@/components/inner-pages/crimson-us-visa"
import { usVisaFaqs } from "@/data/crimson-visa"
import { jsonLdHtml } from "@/data/crimson-site"
import { crumbsLd, faqLd, pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "U.S. Visa Media – Professional Visibility for Founders and Executives",
  description:
    "Media and professional visibility for founders, executives and professionals building careers in the United States. A media service, not legal advice.",
  path: "/us-visa-media",
})

const jsonLd = [
  faqLd(usVisaFaqs),
  crumbsLd([{ name: "Media for Visa & Immigration", path: "/media-for-visa" }, { name: "U.S. visa media", path: "/us-visa-media" }]),
]

export default function UsVisaMediaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <CrimsonUsVisa />
    </>
  )
}
