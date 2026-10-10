import type { MetadataRoute } from "next";
import { asset } from "@/lib/asset";

// Needed for the static export (WordPress build).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Crimson PR",
    short_name: "Crimson PR",
    description: "A global PR and marketing studio for brands, founders, executives and creators.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F3EC",
    theme_color: "#881C2E",
    icons: [
      { src: asset("/assets/img/crimson/logo/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/assets/img/crimson/logo/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
