"use client";
import { EXTERNAL } from "@/data/crimson-site";
import { phoneVideos, videoSection, videoUrl } from "@/data/crimson-videos";
import VideoFrame, { platformIcons } from "./VideoFrame";

/** Influence: three phones, each playing a real video from its platform. Renders nothing without videos. */
export default function VideoPhones() {
  if (!phoneVideos.length) return null;

  return (
    <div className="cr-phones cr-phones--live cr-reveal">
      <ul className="cr-phones__row" aria-label={`Videos from ${phoneVideos.map((v) => v.platform).join(", ")}`}>
        {phoneVideos.map((v) => (
          <li key={`${v.platform}-${v.id}`} className="cr-phones__phone">
            <VideoFrame video={v} />
            <a href={videoUrl(v)} {...EXTERNAL} className="cr-phones__meta" aria-label={`${v.title}, ${v.author} on ${v.platform}`}>
              <i className={platformIcons[v.platform]} aria-hidden="true" />
              <span>
                <strong>{v.platform}</strong>
                <span>{v.author}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="cr-phones__note">{videoSection.phoneNote}</p>
    </div>
  );
}
