import type { MetadataRoute } from "next"
import { siteUrl } from "@/data/crimson-site"

// Needed for the static export (WordPress build).
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
