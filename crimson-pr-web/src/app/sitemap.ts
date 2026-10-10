import type { MetadataRoute } from "next"
import { blogPosts, postHref } from "@/data/crimson-blog"
import { serviceHref, services } from "@/data/crimson-services"
import { siteUrl } from "@/data/crimson-site"

// Needed for the static export (WordPress build).
export const dynamic = "force-static"

const pages = ["", "/services", "/global-media", "/who-we-help", "/our-work", "/about", "/insights", "/us-visa-media", "/faqs", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, priority: path === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${siteUrl}${serviceHref(s.slug)}`, priority: 0.8 })),
    ...blogPosts.map((p) => ({ url: `${siteUrl}${postHref(p.slug)}`, lastModified: p.date, priority: 0.5 })),
  ]
}
