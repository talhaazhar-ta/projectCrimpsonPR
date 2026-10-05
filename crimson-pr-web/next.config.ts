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
      // Old WordPress post URLs (/2026/02/02/<slug>/) now live under /insights.
      { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/aviation-architecture-in-us-roberto-moraga-guerrero", destination: "/insights/aviation-architecture-in-us", permanent: true },
      { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/insights/:slug", permanent: true },
      // Old WordPress archive pages.
      { source: "/category/:slug", destination: "/insights", permanent: true },
      { source: "/blog/page/:n(\\d+)", destination: "/insights", permanent: true },
      // The blog is now "The Crimson Edit" under /insights.
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug", destination: "/insights/:slug", permanent: true },
      // The services index moved, and near-duplicate landing pages point at one canonical page each.
      { source: "/service", destination: "/services", permanent: true },
      { source: "/media-relations", destination: "/pr-agency", permanent: true },
      { source: "/immigration-pr", destination: "/media-for-visa", permanent: true },
      // Old per-service pages. Media articles are now PR; the applicant services sit on the visa media page.
      { source: "/media-pr-articles", destination: "/pr-agency", permanent: true },
      ...["ebook", "scientific-publications", "citations", "business-plan"].map(
        (slug) => ({ source: `/${slug}`, destination: "/media-for-visa#applicant-services", permanent: true }),
      ),
    ];
  },
};

export default nextConfig;
