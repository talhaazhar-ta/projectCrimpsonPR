"use client";
import { RefObject, useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor asked the OS for reduced motion. False during SSR. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/**
 * Scroll-reveal for every `.cr-reveal` element on the page. Elements are only
 * hidden once `html.cr-js` is set, so no-JS visitors and crawlers see everything.
 * Siblings inside a `[data-reveal-stagger]` parent get an incremental delay.
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("cr-js");

    document.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
      group.querySelectorAll<HTMLElement>(":scope > .cr-reveal").forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
      });
    });

    const items = Array.from(document.querySelectorAll<HTMLElement>(".cr-reveal"));
    // Reduced-motion visitors still get the (transform-free) fade; see crimson.css.
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return () => root.classList.remove("cr-js");
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    items.forEach((el) => io.observe(el));

    // Print never shows hidden content (print CSS also forces it visible).
    const onPrint = () => items.forEach((el) => el.classList.add("is-in"));
    window.addEventListener("beforeprint", onPrint);

    return () => {
      io.disconnect();
      window.removeEventListener("beforeprint", onPrint);
      root.classList.remove("cr-js");
    };
  }, []);
}

/** Current `location.hash` without the "#", decoded; "" when absent or malformed. */
export function readHash() {
  const raw = window.location.hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return "";
  }
}

/**
 * Keeps a deep link like `/service#citations` on its section. Images, fonts and
 * reveal transforms above the target shift layout after the browser's own jump,
 * so re-align once the page has settled. Stops as soon as the visitor scrolls.
 * Only `main section[id]` targets are handled; other pages manage their own hashes.
 */
export function useHashScroll() {
  useEffect(() => {
    const target = () => {
      const id = readHash();
      return id ? document.querySelector<HTMLElement>(`main section[id="${CSS.escape(id)}"]`) : null;
    };
    if (!target()) return;

    let cancelled = false;
    const timers: number[] = [];
    const cancel = () => { cancelled = true; };
    const align = () => {
      const el = target();
      if (cancelled || !el) return;
      const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      // Only correct real drift; leave a landing within a few pixels alone.
      if (Math.abs(el.getBoundingClientRect().top - offset) > 4) {
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
      }
    };

    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, cancel, { once: true, passive: true }));

    const settle = () => { timers.push(window.setTimeout(align, 150), window.setTimeout(align, 700)); };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    if (document.fonts?.ready) document.fonts.ready.then(align);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("load", settle);
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, []);
}

/** Header state: `scrolled` past a threshold, `hidden` while scrolling down. */
export function useScrollHeader(threshold = 120) {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    let hidden = false;

    const update = () => {
      ticking = false;
      const y = Math.max(window.scrollY, 0);
      const scrolled = y > threshold;
      const delta = y - lastY;
      if (!scrolled) hidden = false;
      else if (delta > 6) hidden = true;
      else if (delta < -6) hidden = false;
      lastY = y;
      setState((prev) => (prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return state;
}

/** Keep Tab focus inside `ref` while `active`; restore focus on close. */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const panel = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const selector = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>(selector));

    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [active, ref, onEscape]);
}
