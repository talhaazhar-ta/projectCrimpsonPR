"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { outletLogos } from "@/data/crimson-site";

const half = Math.ceil(outletLogos.length / 2);
const rows = [outletLogos.slice(0, half), outletLogos.slice(half)];

export default function LogoMarquee({ title = "Our clients have been featured in" }: { title?: string }) {
  const ref = useRef<HTMLElement | null>(null);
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
    <section ref={ref} className={`cr-logos ${visible ? "" : "is-paused"}`} aria-labelledby="cr-logos-title">
      <div className="container">
        <h2 id="cr-logos-title" className="cr-logos__title cr-mono">{title}</h2>
      </div>
      <div className="cr-logos__rows">
        {rows.map((row, r) => (
          <div key={r} className={`cr-logos__viewport ${r ? "is-reverse" : ""}`}>
            <ul className="cr-logos__track">
              {[...row, ...row].map((l, i) => (
                <li key={`${l.name}-${i}`} aria-hidden={i >= row.length ? true : undefined}>
                  <Image src={l.src} alt={i >= row.length ? "" : l.name} width={240} height={120} sizes="120px" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
