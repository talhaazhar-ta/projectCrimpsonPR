import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let the site's JS load when opened via 127.0.0.1 or the LAN
  // address (e.g. testing on a phone). Without this, Next blocks the scripts
  // and animations/carousels silently don't run.
  allowedDevOrigins: ["127.0.0.1", "192.168.100.226"],
  async redirects() {
    return [
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      // Old WordPress post URLs (/2026/02/02/<slug>/) now live under /blog.
      { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/aviation-architecture-in-us-roberto-moraga-guerrero", destination: "/blog/aviation-architecture-in-us", permanent: true },
      { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/blog/:slug", permanent: true },
      // Old WordPress archive pages.
      { source: "/category/:slug", destination: "/blog", permanent: true },
      { source: "/blog/page/:n(\\d+)", destination: "/blog", permanent: true },
      // Old per-service pages now live as sections of /service.
      ...["ebook", "media-pr-articles", "scientific-publications", "citations", "business-plan", "influencer-marketing"].map(
        (slug) => ({ source: `/${slug}`, destination: `/service#${slug}`, permanent: true }),
      ),
    ];
  },
};

export default nextConfig;
