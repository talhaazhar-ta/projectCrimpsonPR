import type { NextConfig } from "next";
import { siteRedirects } from "./redirects";

// `npm run build:wordpress` sets this: the site is exported as static files and shipped
// inside the WordPress plugin in ../wordpress/crimson-pr-site, which also handles the redirects.
const forWordPress = process.env.BUILD_TARGET === "wordpress";

const nextConfig: NextConfig = {
  // Dev only: let the site's JS load when opened via 127.0.0.1 or the LAN
  // address (e.g. testing on a phone). Without this, Next blocks the scripts
  // and animations/carousels silently don't run.
  allowedDevOrigins: ["127.0.0.1", "192.168.100.226"],
  ...(forWordPress
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        // JS, CSS and fonts load straight from the plugin folder, without going through PHP.
        // (Images do the same through `asset()` in src/lib/asset.ts.)
        assetPrefix: process.env.NEXT_PUBLIC_ASSET_BASE,
      }
    : {
        async redirects() {
          return siteRedirects;
        },
      }),
};

export default nextConfig;
