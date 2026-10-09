"use client";
import { useEffect, useRef, useState } from "react";
import { EXTERNAL } from "@/data/crimson-site";
import { videoEmbed, videoSection, videoUrl, videos, type Video } from "@/data/crimson-videos";

const icons: Record<Video["platform"], string> = {
  YouTube: "fab fa-youtube",
  Instagram: "fab fa-instagram",
  TikTok: "fab fa-tiktok",
  Facebook: "fab fa-facebook-f",
};

type CardProps = {
  video: Video;
  /** YouTube only: this card's player is the one open. */
  playing: boolean;
  onPlay: () => void;
};

function VideoCard({ video: v, playing, onPlay }: CardProps) {
  const ref = useRef<HTMLLIElement | null>(null);
  const isYouTube = v.platform === "YouTube";
  // YouTube has a thumbnail, so its player loads on click. The others load once the card is near the screen.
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
    <li ref={ref} className="cr-video">
      <div className="cr-video__frame">
        {live ? (
          <iframe
            src={videoEmbed(v)}
            title={label}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : isYouTube ? (
          // A link, so it still opens the video where scripts do not run; with scripts it plays in place.
          <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__play" onClick={(e) => { e.preventDefault(); onPlay(); }} aria-label={`Play: ${label}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${v.id}/oar2.jpg`} alt="" loading="lazy" decoding="async" />
            <span aria-hidden="true"><i className="fas fa-play" /></span>
          </a>
        ) : (
          // Shown until the player loads. The title below is the same link, so this one stays out of the tab order.
          <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__wait" tabIndex={-1} aria-hidden="true"><i className={icons[v.platform]} /></a>
        )}
      </div>
      <div className="cr-video__meta">
        <span className="cr-v-tag"><i className={icons[v.platform]} aria-hidden="true" /> {v.platform}</span>
        <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__title">{v.title}</a>
        <span className="cr-video__by">{v.author}</span>
      </div>
    </li>
  );
}

/** A row of public videos from other creators. Renders nothing if crimson-videos.ts is empty. */
export default function VideoShowcase() {
  const track = useRef<HTMLUListElement | null>(null);
  // One YouTube player at a time: starting another puts the first back to its thumbnail, so two never sound together.
  const [playing, setPlaying] = useState<string | null>(null);
  if (!videos.length) return null;

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".cr-video");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <section className="cr-section cr-videos" id="videos" aria-labelledby="cr-videos-title">
      <div className="container">
        <div className="cr-carousel-head">
          <div className="cr-head mb-0">
            <span className="cr-kicker cr-reveal">{videoSection.kicker}</span>
            <h2 id="cr-videos-title" className="cr-h2 cr-h2--xl cr-reveal">{videoSection.title}</h2>
            <p className="cr-sub cr-reveal">{videoSection.text}</p>
          </div>
          <div className="cr-carousel-nav cr-reveal">
            <button type="button" className="cr-round-btn" onClick={() => move(-1)} aria-label="Previous videos"><span aria-hidden="true">←</span></button>
            <button type="button" className="cr-round-btn" onClick={() => move(1)} aria-label="More videos"><span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>

      <div className="cr-videos__viewport cr-reveal">
        <ul ref={track} className="cr-videos__track" tabIndex={0} aria-label="Videos">
          {videos.map((v) => <VideoCard key={`${v.platform}-${v.id}`} video={v} playing={playing === v.id} onPlay={() => setPlaying(v.id)} />)}
        </ul>
      </div>

      <div className="container">
        <p className="cr-videos__note cr-reveal">{videoSection.note}</p>
      </div>
    </section>
  );
}
