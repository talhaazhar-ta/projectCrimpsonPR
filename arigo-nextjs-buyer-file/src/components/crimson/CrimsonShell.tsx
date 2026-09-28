"use client";
import type { ReactNode } from "react";
import CrimsonHeader from "./CrimsonHeader";
import CrimsonFooter from "./CrimsonFooter";
import BackToTop from "./BackToTop";
import { useHashScroll, useReveal } from "./hooks";

// Shared frame for every Crimson page. Scroll reveals come from `useReveal`;
// the template's Wrapper (wowjs, custom cursor, GSAP text effects) is not used.
export default function CrimsonShell({ children }: { children: ReactNode }) {
  useReveal();
  useHashScroll();

  return (
    <div className="cr-page">
      <a href="#main" className="cr-skip">Skip to content</a>
      <CrimsonHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <CrimsonFooter />
      <BackToTop />
    </div>
  );
}
