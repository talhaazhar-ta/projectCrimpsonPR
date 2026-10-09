// Videos shown on the home page. Edit copy and the list here, not in components.
// These are public videos from other creators, picked because they are about PR, brand and visibility.
// They are not The Crimson PR's work, and the section says so.
// TODO(client): swap in The Crimson PR's own videos as they are published. To add one, copy the id from its URL:
//   YouTube   youtube.com/shorts/<id> or youtube.com/watch?v=<id>
//   Instagram instagram.com/reel/<id>/
//   TikTok    tiktok.com/@name/video/<id>
//   Facebook  facebook.com/<page>/videos/<id>/  (also set `page`)

export const videoSection = {
  kicker: "Worth watching",
  title: "PR, brand and influence, in short videos.",
  text: "A few videos we think are worth your time, from people who talk about visibility for a living.",
  note: "Videos belong to their creators and play from YouTube, Instagram, TikTok and Facebook.",
  phoneNote: "Videos belong to their creators.",
};

export type Platform = "YouTube" | "Instagram" | "TikTok" | "Facebook";

export type Video = {
  platform: Platform;
  id: string;
  /** Facebook only: the page name in the video URL. */
  page?: string;
  /** TikTok only: the account handle in the video URL. */
  handle?: string;
  title: string;
  author: string;
};

export const videos: Video[] = [
  { platform: "YouTube", id: "A-McQ3nkMhs", title: "How to build a massive brand", author: "GaryVee" },
  { platform: "Instagram", id: "DeJypRoxEsM", title: "Stop selling, start enabling: a brand stunt explained", author: "Entrepreneur" },
  { platform: "TikTok", id: "7203383205309844778", handle: "neilpatel", title: "Building a personal brand from scratch", author: "Neil Patel" },
  { platform: "Facebook", id: "1654921864942450", page: "gary", title: "Why every brand should be on Reels", author: "Gary Vaynerchuk" },
  { platform: "YouTube", id: "SXQntPHH7j8", title: "How to master personal branding", author: "TEDx Talks" },
  { platform: "Instagram", id: "DeM5jOhmTYm", title: "Content now earns the views, not follower counts", author: "GaryVee" },
  { platform: "TikTok", id: "7570767909862018359", handle: "morgannllee", title: "How creators pitch themselves to brands", author: "Morgan Lee" },
  { platform: "Facebook", id: "1451959683538606", page: "neilkpatel", title: "How to get AI to surface your brand", author: "Neil Patel" },
];

// The Influence phones play the first video of each of these platforms; the row below shows the rest.
const phonePlatforms: Platform[] = ["Instagram", "TikTok", "YouTube"];
export const phoneVideos = phonePlatforms.flatMap((p) => videos.find((v) => v.platform === p) ?? []);
export const rowVideos = videos.filter((v) => !phoneVideos.includes(v));

/** The video's page on its own platform. */
export const videoUrl = (v: Video) => {
  switch (v.platform) {
    case "YouTube": return `https://www.youtube.com/shorts/${v.id}`;
    case "Instagram": return `https://www.instagram.com/reel/${v.id}/`;
    case "TikTok": return `https://www.tiktok.com/@${v.handle}/video/${v.id}`;
    case "Facebook": return `https://www.facebook.com/${v.page}/videos/${v.id}/`;
  }
};

/** The player address for an iframe. No third-party script is needed for any of them. */
export const videoEmbed = (v: Video) => {
  switch (v.platform) {
    case "YouTube": return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`;
    case "Instagram": return `https://www.instagram.com/reel/${v.id}/embed/`;
    case "TikTok": return `https://www.tiktok.com/player/v1/${v.id}?rel=0`;
    case "Facebook": return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(videoUrl(v))}&show_text=false`;
  }
};
