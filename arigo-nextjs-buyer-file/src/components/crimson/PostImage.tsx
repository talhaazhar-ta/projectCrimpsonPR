"use client";
import { useCallback, useState } from "react";
import Image from "next/image";

type Props = { src: string; alt?: string; sizes: string; priority?: boolean };

/** Fills its (positioned) parent; falls back to a branded tile if the image fails. */
export default function PostImage({ src, alt = "", sizes, priority }: Props) {
  const [failed, setFailed] = useState(false);

  // An image that already failed before React attached `onError` (server-rendered
  // HTML, slow hydration) never fires the event, so check it once on mount.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <span className="cr-post__fallback" aria-hidden="true">The Crimson PR</span>;
  return <Image ref={check} src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} />;
}
