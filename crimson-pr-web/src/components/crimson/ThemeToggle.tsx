"use client";
import { useEffect, useSyncExternalStore } from "react";
import { DARK_QUERY, THEME_CHROME, THEME_KEY, type Theme } from "./theme";

const EVENT = "cr-themechange";

const isTheme = (v: unknown): v is Theme => v === "light" || v === "dark";

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return isTheme(v) ? v : null;
  } catch {
    return null;
  }
}

const current = (): Theme => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

function apply(theme: Theme, animate: boolean) {
  const root = document.documentElement;
  if (current() === theme && root.hasAttribute("data-theme")) return;
  if (animate) {
    root.classList.add("cr-theming");
    window.setTimeout(() => root.classList.remove("cr-theming"), 450);
  }
  root.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  // Another tab changed the choice (or cleared it): follow along.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== null && e.key !== THEME_KEY) return;
    apply(stored() ?? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light"), false);
  };
  // The device switched (e.g. sunset schedule): follow it unless the visitor chose a theme here.
  const mq = window.matchMedia(DARK_QUERY);
  const onSystem = () => {
    if (!stored()) apply(mq.matches ? "dark" : "light", false);
  };
  // A page restored from the back/forward cache keeps its old attribute; re-check it.
  const onShow = (e: PageTransitionEvent) => {
    if (e.persisted) apply(stored() ?? (mq.matches ? "dark" : "light"), false);
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", onShow);
  mq.addEventListener("change", onSystem);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("pageshow", onShow);
    mq.removeEventListener("change", onSystem);
  };
}

/**
 * Light/dark switch. The theme lives on `<html data-theme>`; this button only reads and flips it.
 * `labelled` adds the words "Dark mode" / "Light mode" next to the icon (menu and footer).
 */
export default function ThemeToggle({ labelled = false }: { labelled?: boolean }) {
  const theme = useSyncExternalStore<Theme>(subscribe, current, () => "light");

  useEffect(() => {
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = THEME_CHROME[theme]; });
  }, [theme]);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: the choice lasts for this page view */ }
    apply(next, true);
  };

  return (
    <button
      type="button"
      className={labelled ? "cr-theme cr-theme--labelled" : "cr-theme"}
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={labelled ? undefined : theme === "dark" ? "Light mode" : "Dark mode"}
      suppressHydrationWarning
    >
      <svg className="cr-theme__moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="cr-theme__sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      {labelled && <span className="cr-theme__label">{theme === "dark" ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
