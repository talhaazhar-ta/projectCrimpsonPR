"use client";
import { useEffect, useRef, useState } from "react";
import { brandWords } from "@/data/crimson-site";

/** A single moving line of the brand vocabulary, closing the home hero. Decorative: the words are read out once. */
export default function BrandTicker() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  // Don't animate while off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`cr-ticker${visible ? "" : " is-paused"}`}>
      <p className="visually-hidden">{brandWords.join(", ")}</p>
      <div className="cr-ticker__track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {brandWords.map((w) => <li key={w}>{w}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
