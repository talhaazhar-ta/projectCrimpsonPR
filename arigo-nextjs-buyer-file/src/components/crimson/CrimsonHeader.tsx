"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { contact, EXTERNAL, navItems } from "@/data/crimson-home";
import { useFocusTrap, useScrollHeader } from "./hooks";

const DESKTOP = "(min-width: 1200px)";

export default function CrimsonHeader() {
  const pathname = usePathname();
  const { scrolled, hidden } = useScrollHeader(160);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [drawerSubOpen, setDrawerSubOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLLIElement | null>(null);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  useFocusTrap(panelRef, drawerOpen, closeDrawer);

  // Lock page scroll while the drawer is open; always restore on close/unmount.
  useEffect(() => {
    if (!drawerOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [drawerOpen]);

  // Close the drawer if the viewport grows to desktop (rotation, resize).
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = () => mq.matches && setDrawerOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Desktop dropdown: close on outside click or Escape.
  useEffect(() => {
    if (!subOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!subRef.current?.contains(e.target as Node)) setSubOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubOpen(false);
        subRef.current?.querySelector<HTMLButtonElement>(".cr-sub-toggle")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [subOpen]);

  return (
    <>
      <div className="cr-topbar">
        <div className="container cr-topbar__inner">
          <span className="cr-mono">PR for Immigration · Academia · Business</span>
          <div className="cr-topbar__links">
            <a href={contact.phoneHref}><i className="fas fa-phone-alt" aria-hidden="true" /> {contact.phone}</a>
            <a href={`mailto:${contact.email}`}><i className="far fa-envelope" aria-hidden="true" /> {contact.email}</a>
          </div>
        </div>
      </div>

      <header className={`cr-header ${scrolled ? "is-scrolled" : ""} ${hidden && !drawerOpen && !subOpen ? "is-hidden" : ""}`}>
        <div className="container cr-nav__inner">
          <Link href="/" className="cr-logo" aria-label="The Crimson PR — home">
            <Image src="/assets/img/crimson/logo-new-sm.png" alt="The Crimson PR" width={400} height={125} priority sizes="160px" />
          </Link>

          <nav aria-label="Main" className="cr-nav__menu">
            <ul>
              {navItems.map((item) =>
                item.children ? (
                  <li key={item.label} ref={subRef} className={`has-sub ${subOpen ? "is-open" : ""}`}>
                    <a href={item.href}>{item.label}</a>
                    <button
                      type="button"
                      className="cr-sub-toggle"
                      aria-expanded={subOpen}
                      aria-controls="cr-services-menu"
                      aria-label={`${item.label} submenu`}
                      onClick={() => setSubOpen((o) => !o)}
                    >
                      <i className="fas fa-chevron-down" aria-hidden="true" />
                    </button>
                    <ul className="cr-dropdown" id="cr-services-menu">
                      {item.children.map((c) => (
                        <li key={c.label}><a href={c.href}>{c.label}</a></li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a href={item.href} aria-current={item.href === pathname ? "page" : undefined}>{item.label}</a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary cr-nav__cta">
            Book a free consultation
          </a>

          <button
            type="button"
            className="cr-burger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="cr-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`cr-drawer ${drawerOpen ? "is-open" : ""}`} id="cr-drawer" inert={!drawerOpen}>
        <div className="cr-drawer__backdrop" onClick={closeDrawer} />
        <div className="cr-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}>
          <div className="cr-drawer__head">
            <Image src="/assets/img/crimson/logo-new-sm.png" alt="The Crimson PR" width={400} height={125} sizes="140px" />
            <button type="button" className="cr-drawer__close" aria-label="Close menu" onClick={closeDrawer}>
              <i className="fas fa-times" aria-hidden="true" />
            </button>
          </div>
          <ul className="cr-drawer__list">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <div className="cr-drawer__row">
                      <a href={item.href} onClick={closeDrawer}>{item.label}</a>
                      <button
                        type="button"
                        className="cr-drawer__toggle"
                        aria-expanded={drawerSubOpen}
                        aria-controls="cr-drawer-services"
                        aria-label={`${item.label} submenu`}
                        onClick={() => setDrawerSubOpen((o) => !o)}
                      >
                        <i className="fas fa-chevron-down" aria-hidden="true" />
                      </button>
                    </div>
                    <ul id="cr-drawer-services" className={drawerSubOpen ? "is-open" : ""} hidden={!drawerSubOpen}>
                      {item.children.map((c) => (
                        <li key={c.label}><a href={c.href} onClick={closeDrawer}>{c.label}</a></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={item.href} onClick={closeDrawer} aria-current={item.href === pathname ? "page" : undefined}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
          <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary w-100">Book a free consultation</a>
          <div className="cr-drawer__contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}
