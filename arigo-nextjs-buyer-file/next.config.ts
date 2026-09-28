import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let the site's JS load when opened via 127.0.0.1 or the LAN
  // address (e.g. testing on a phone). Without this, Next blocks the scripts
  // and animations/carousels silently don't run.
  allowedDevOrigins: ["127.0.0.1", "192.168.100.226"],
};

export default nextConfig;
