"use client";
import type { ReactNode } from "react";
import CrimsonHeader from "./CrimsonHeader";
import CrimsonFooter from "./CrimsonFooter";
import BackToTop from "./BackToTop";
import StickyCta from "./StickyCta";
import { useHashScroll, useReveal } from "./hooks";

// Shared frame for every Crimson page. Scroll reveals come from `useReveal`.
export default function CrimsonShell({ children, className }: { children: ReactNode; className?: string }) {
  useReveal();
  useHashScroll();

  return (
    <div className={className ? `cr-page ${className}` : "cr-page"}>
      <a href="#main" className="cr-skip">Skip to content</a>
      <CrimsonHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <CrimsonFooter />
      <StickyCta />
      <BackToTop />
    </div>
  );
}
