"use client";
import { useEffect, useRef, useState } from "react";
import { EXTERNAL } from "@/data/crimson-home";

export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // Clipboard needs a secure context or permission; report it instead of failing silently.
    }
    setCopied(ok ? "ok" : "fail");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied("idle"), 2500);
  };

  const enc = encodeURIComponent;
  return (
    <div className="cr-share">
      <h2 className="cr-share__title">Share this story</h2>
      <ul>
        <li>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} {...EXTERNAL}>
            LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`} {...EXTERNAL}>
            X<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <button type="button" onClick={copy}>
            {copied === "ok" ? "Link copied" : copied === "fail" ? "Copy failed" : "Copy link"}
          </button>
        </li>
      </ul>
      <p className="visually-hidden" role="status" aria-live="polite">
        {copied === "ok" ? "Link copied to clipboard" : copied === "fail" ? "Could not copy the link" : ""}
      </p>
    </div>
  );
}
