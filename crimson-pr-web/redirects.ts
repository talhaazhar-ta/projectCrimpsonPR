// Old URLs that must keep working. Used by next.config.ts (Node server build) and by
// scripts/build-wordpress.mjs, which hands the same list to the WordPress plugin.
// Keep to plain paths, `:name` and `:name(regex)`: the script only converts those.

export type SiteRedirect = { source: string; destination: string; permanent: true };

export const siteRedirects: SiteRedirect[] = [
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
    (slug): SiteRedirect => ({ source: `/${slug}`, destination: "/media-for-visa#applicant-services", permanent: true }),
  ),
];
