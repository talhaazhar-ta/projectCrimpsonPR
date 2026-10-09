"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EXTERNAL } from "@/data/crimson-site";
import { videoEmbed, videoUrl, type Video } from "@/data/crimson-videos";

export const platformIcons: Record<Video["platform"], string> = {
  YouTube: "fab fa-youtube",
  Instagram: "fab fa-instagram",
  TikTok: "fab fa-tiktok",
  Facebook: "fab fa-facebook-f",
};

// One YouTube player at a time across the whole page (the phones and the row): starting another
// puts the first back to its thumbnail, so two never sound together.
let openId: string | null = null;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const open = (id: string) => { openId = id; listeners.forEach((fn) => fn()); };

/** One 9:16 player. Used by the video row and by the Influence phones. */
export default function VideoFrame({ video: v }: { video: Video }) {
  const playing = useSyncExternalStore(subscribe, () => openId === v.id, () => false);
  const ref = useRef<HTMLDivElement | null>(null);
  const isYouTube = v.platform === "YouTube";
  // YouTube has a thumbnail, so its player loads on click. The others load once the frame is near the screen.
  const [near, setNear] = useState(false);
  const live = isYouTube ? playing : near;

  useEffect(() => {
    const el = ref.current;
    if (isYouTube || !el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [isYouTube]);

  const label = `${v.title}, ${v.author} on ${v.platform}`;

  return (
    <div ref={ref} className="cr-video__frame">
      {live ? (
        <iframe
          src={videoEmbed(v)}
          title={label}
          loading="lazy"
          // Instagram's embed is taller than the frame; without this the first swipe scrolls inside it and the page stays put.
          scrolling="no"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : isYouTube ? (
        // A link, so it still opens the video where scripts do not run; with scripts it plays in place.
        <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__play" onClick={(e) => { e.preventDefault(); open(v.id); }} aria-label={`Play: ${label}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${v.id}/oar2.jpg`} alt="" loading="lazy" decoding="async" />
          <span aria-hidden="true"><i className="fas fa-play" /></span>
        </a>
      ) : (
        // Shown until the player loads. The text link beside the frame is the same link, so this one stays out of the tab order.
        <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__wait" tabIndex={-1} aria-hidden="true"><i className={platformIcons[v.platform]} /></a>
      )}
    </div>
  );
}
