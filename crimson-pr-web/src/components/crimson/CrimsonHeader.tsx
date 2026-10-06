"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { contact, cta, EXTERNAL, navItems, tagline, type NavItem } from "@/data/crimson-site";
import { readHash, useFocusTrap, useScrollHeader } from "./hooks";
import ThemeToggle from "./ThemeToggle";

const DESKTOP = "(min-width: 1280px)";

const subId = (item: NavItem) => `cr-sub-${item.label.toLowerCase().replace(/\W+/g, "-")}`;
const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const splitHref = (href: string) => {
  const i = href.indexOf("#");
  return i < 0 ? { path: href, hash: "" } : { path: href.slice(0, i) || "/", hash: href.slice(i + 1) };
};
// Story pages (/insights/<slug>) keep "Insights" marked as current. A link with a
// #fragment (/who-we-help#founders) is current only while that fragment is in the URL.
const isCurrent = (href: string | undefined, pathname: string, hash = "") => {
  if (!href) return false;
  const l = splitHref(href);
  const path = trim(l.path);
  return (path === trim(pathname) || (path === "/insights" && trim(pathname).startsWith("/insights/"))) && (!l.hash || l.hash === hash);
};
// A parent counts as current when one of its own pages is open (e.g. What we do on /pr-agency).
const hasCurrentChild = (item: NavItem, pathname: string, hash = "") => !!item.children?.some((c) => isCurrent(c.href, pathname, hash));

export default function CrimsonHeader() {
  const pathname = usePathname();
  const { scrolled, hidden } = useScrollHeader(160);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const [drawerSubOpen, setDrawerSubOpen] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  // URL fragment, tracked so the section the visitor jumped to shows as current.
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(readHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  // Open the drawer with the section that holds the current page already expanded.
  const openDrawer = () => {
    setDrawerSubOpen(navItems.find((i) => hasCurrentChild(i, pathname, hash))?.label ?? null);
    setDrawerOpen(true);
  };

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // Drawer links to a section of the page already open: the drawer locks body scroll,
  // so let it release first, then scroll. Everything else navigates normally.
  const onDrawerLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string | undefined) => {
    closeDrawer();
    if (!href || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const l = splitHref(href);
    if (!l.hash || trim(l.path) !== trim(pathname)) return;
    const id = (() => { try { return decodeURIComponent(l.hash); } catch { return ""; } })();
    e.preventDefault();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      window.history.pushState(null, "", href);
      setHash(id);
    }));
  };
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

  // Desktop dropdowns: one open at a time; close on outside click or Escape.
  useEffect(() => {
    if (!subOpen) return;
    const openLi = () => navRef.current?.querySelector<HTMLElement>(".has-sub.is-open");
    const onDown = (e: PointerEvent) => {
      if (!openLi()?.contains(e.target as Node)) setSubOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        openLi()?.querySelector<HTMLButtonElement>("button")?.focus();
        setSubOpen(null);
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
          <span className="cr-mono">{tagline}</span>
          <div className="cr-topbar__links">
            <a href={contact.phoneHref}><i className="fas fa-phone-alt" aria-hidden="true" /> {contact.phone}</a>
            <a href={`mailto:${contact.email}`}><i className="far fa-envelope" aria-hidden="true" /> {contact.email}</a>
          </div>
        </div>
      </div>

      <header className={`cr-header ${scrolled ? "is-scrolled" : ""} ${hidden && !drawerOpen && subOpen === null ? "is-hidden" : ""}`}>
        <div className="container cr-nav__inner">
          <Link href="/" className="cr-logo" aria-label="The Crimson PR — home">
            <Image src="/assets/img/crimson/logo-new-sm.png" alt="The Crimson PR" width={400} height={125} priority sizes="160px" className="cr-logo__light" />
            <Image src="/assets/img/crimson/logo-new-sm-wh.png" alt="The Crimson PR" width={400} height={125} loading="eager" sizes="160px" className="cr-logo__dark" />
          </Link>

          <nav aria-label="Main" className="cr-nav__menu" ref={navRef}>
            <ul>
              {navItems.map((item) => {
                const current = isCurrent(item.href, pathname);
                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <a href={item.href} aria-current={current ? "page" : undefined}>{item.label}</a>
                    </li>
                  );
                }
                const id = subId(item);
                const open = subOpen === item.label;
                const toggle = () => setSubOpen(open ? null : item.label);
                return (
                  <li key={item.label} className={`has-sub ${open ? "is-open" : ""} ${hasCurrentChild(item, pathname, hash) ? "has-current" : ""}`}>
                    {item.href ? (
                      <>
                        <a href={item.href} aria-current={current ? "page" : undefined}>{item.label}</a>
                        <button type="button" className="cr-sub-toggle" aria-expanded={open} aria-controls={id} aria-label={`${item.label} submenu`} onClick={toggle}>
                          <i className="fas fa-chevron-down" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <button type="button" className="cr-sub-label" aria-expanded={open} aria-controls={id} onClick={toggle}>
                        {item.label} <i className="fas fa-chevron-down" aria-hidden="true" />
                      </button>
                    )}
                    <ul className={`cr-dropdown${item.children.length > 8 ? " cr-dropdown--wide" : ""}`} id={id}>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          {/* Same-page anchors (e.g. /who-we-help#startups) don't reload, so close the menu here. */}
                          <a href={c.href} onClick={() => setSubOpen(null)} aria-current={isCurrent(c.href, pathname, hash) ? "page" : undefined}>{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href={contact.projectUrl} className="cr-btn cr-btn--primary cr-nav__cta">
            {cta.primary}
          </Link>

          <ThemeToggle />

          <button
            type="button"
            className="cr-burger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="cr-drawer"
            onClick={openDrawer}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`cr-drawer ${drawerOpen ? "is-open" : ""}`} id="cr-drawer" inert={!drawerOpen}>
        <div className="cr-drawer__backdrop" onClick={closeDrawer} />
        <div className="cr-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu" ref={panelRef}>
          <div className="cr-drawer__head">
            <Image src="/assets/img/crimson/logo-new-sm.png" alt="The Crimson PR" width={400} height={125} sizes="140px" className="cr-logo__light" />
            <Image src="/assets/img/crimson/logo-new-sm-wh.png" alt="The Crimson PR" width={400} height={125} sizes="140px" className="cr-logo__dark" />
            <button type="button" className="cr-drawer__close" aria-label="Close menu" onClick={closeDrawer}>
              <i className="fas fa-times" aria-hidden="true" />
            </button>
          </div>
          <ul className="cr-drawer__list">
            {navItems.map((item) => {
              const current = isCurrent(item.href, pathname);
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <a href={item.href} onClick={closeDrawer} aria-current={current ? "page" : undefined}>{item.label}</a>
                  </li>
                );
              }
              const id = `${subId(item)}-drawer`;
              const open = drawerSubOpen === item.label;
              const toggle = () => setDrawerSubOpen(open ? null : item.label);
              return (
                <li key={item.label}>
                  <div className="cr-drawer__row">
                    {item.href ? (
                      <>
                        <a href={item.href} onClick={closeDrawer} aria-current={current ? "page" : undefined}>{item.label}</a>
                        <button type="button" className="cr-drawer__toggle" aria-expanded={open} aria-controls={id} aria-label={`${item.label} submenu`} onClick={toggle}>
                          <i className="fas fa-chevron-down" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <button type="button" className="cr-drawer__label" aria-expanded={open} aria-controls={id} onClick={toggle}>
                        {item.label}
                        <i className="fas fa-chevron-down" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <ul id={id} className={open ? "is-open" : ""} hidden={!open}>
                    {item.children.map((c) => (
                      <li key={c.label}><a href={c.href} onClick={(e) => onDrawerLink(e, c.href)} aria-current={isCurrent(c.href, pathname, hash) ? "page" : undefined}>{c.label}</a></li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="cr-drawer__actions">
            <Link href={contact.projectUrl} onClick={closeDrawer} className="cr-btn cr-btn--primary w-100">{cta.primary}</Link>
            <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--outline w-100">{cta.secondary}</a>
          </div>
          <ThemeToggle labelled />
          <div className="cr-drawer__contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}
