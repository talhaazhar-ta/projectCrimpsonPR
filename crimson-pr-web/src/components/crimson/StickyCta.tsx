"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { contact, cta, EXTERNAL } from "@/data/crimson-site";
import ActionLink from "./ActionLink";

const FIELD = "input, textarea, select";

/**
 * Phone-only action bar. It appears once the page hero has scrolled away and steps aside
 * near the footer and while a form field has focus, so it never covers what the visitor is doing.
 * Not shown on the contact page, which is already the destination.
 */
export default function StickyCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const enabled = !pathname.startsWith("/contact");

  useEffect(() => {
    if (!enabled) return;
    let ticking = false;
    let typing = false;
    const update = () => {
      ticking = false;
      const footer = document.querySelector(".cr-footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 40 : false;
      setShow(window.scrollY > window.innerHeight * 0.9 && !nearFooter && !typing);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      typing = e.target instanceof Element && e.target.matches(FIELD);
      update();
    };
    const onFocusOut = () => { typing = false; update(); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className={`cr-sticky${show ? " is-visible" : ""}`} inert={!show}>
      <ActionLink href={contact.projectUrl} className="cr-btn cr-btn--primary">{cta.primary}</ActionLink>
      <a href={contact.whatsappUrl} {...EXTERNAL} className="cr-sticky__icon" aria-label="Message us on WhatsApp (opens in a new tab)">
        <i className="fab fa-whatsapp" aria-hidden="true" />
      </a>
      <a href={contact.phoneHref} className="cr-sticky__icon" aria-label={`Call ${contact.phone}`}>
        <i className="fas fa-phone-alt" aria-hidden="true" />
      </a>
    </div>
  );
}
