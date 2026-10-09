"use client";
import { useRef } from "react";
import { EXTERNAL } from "@/data/crimson-site";
import { rowVideos as videos, videoSection, videoUrl, type Video } from "@/data/crimson-videos";
import VideoFrame, { platformIcons } from "./VideoFrame";

function VideoCard({ video: v }: { video: Video }) {
  return (
    <li className="cr-video">
      <VideoFrame video={v} />
      <div className="cr-video__meta">
        <span className="cr-v-tag"><i className={platformIcons[v.platform]} aria-hidden="true" /> {v.platform}</span>
        <a href={videoUrl(v)} {...EXTERNAL} className="cr-video__title">{v.title}</a>
        <span className="cr-video__by">{v.author}</span>
      </div>
    </li>
  );
}

/** A row of public videos from other creators. Renders nothing if there are none left after the Influence phones. */
export default function VideoShowcase() {
  const track = useRef<HTMLUListElement | null>(null);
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
          {videos.map((v) => <VideoCard key={`${v.platform}-${v.id}`} video={v} />)}
        </ul>
      </div>

      <div className="container">
        <p className="cr-videos__note cr-reveal">{videoSection.note}</p>
      </div>
    </section>
  );
}
