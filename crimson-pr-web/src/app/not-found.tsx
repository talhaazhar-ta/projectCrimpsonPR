import { Metadata } from "next"
import Link from "next/link"
import CrimsonHeader from "@/components/crimson/CrimsonHeader"
import CrimsonFooter from "@/components/crimson/CrimsonFooter"
import { contact, EXTERNAL } from "@/data/crimson-home"

export const metadata: Metadata = {
  title: "Page not found – The Crimson PR",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="cr-page">
      <CrimsonHeader />
      <main id="main" className="cr-section cr-404">
        <div className="container">
          <span className="cr-kicker">Error 404</span>
          <h1 className="cr-display">Page not found</h1>
          <p className="cr-lead">The page you&apos;re looking for doesn&apos;t exist or has moved. Please use the links below to continue.</p>
          <div className="cr-hero__actions">
            <Link href="/" className="cr-btn cr-btn--primary">Back to the home page</Link>
            <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--link">
              Book a free consultation <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </main>
      <CrimsonFooter />
    </div>
  )
}
