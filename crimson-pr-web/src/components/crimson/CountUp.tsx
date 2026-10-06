"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  value: number;
  suffix?: string;
  duration?: number;
}

/**
 * Renders the final value on the server (SEO / no-JS), then counts up from 0
 * the first time it scrolls into view. Numbers changing in place is not
 * large motion, so this also runs for reduced-motion visitors.
 */
export default function CountUp({ value, suffix = "", duration = 1800 }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    let raf = 0;
    const rect = el.getBoundingClientRect();
    // Already on screen at load: leave the final number alone.
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setShown(0);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(Math.round(eased * value));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);

    // Printing before the number has been scrolled to must not print a zero.
    const onPrint = () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setShown(value);
    };
    window.addEventListener("beforeprint", onPrint);

    return () => {
      window.removeEventListener("beforeprint", onPrint);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="cr-count">
      <span aria-hidden="true">{shown.toLocaleString("en-US")}<span className="cr-count__suffix">{suffix}</span></span>
      <span className="visually-hidden">{value.toLocaleString("en-US")}{suffix}</span>
    </span>
  );
}
