"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import CtaBand from "@/components/crimson/CtaBand";
import { contact, EXTERNAL } from "@/data/crimson-home";
import { allFaqs, faqCategories, faqQuickFacts, type FaqItem } from "@/data/crimson-faqs";

const catAnchor = (id: string) => `cat-${id}`;

function HeroVisual({ onPick }: { onPick: (id: string, e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <aside className="cr-faq-glance" aria-labelledby="cr-glance-title">
      <h2 id="cr-glance-title" className="cr-faq-glance__title">At a glance</h2>
      <ul>
        {faqQuickFacts.map((f, i) => (
          <li key={f.href} style={{ ["--i" as string]: i }}>
            <a href={f.href} onClick={(e) => onPick(f.href.slice(1), e)}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function matches(item: FaqItem, q: string) {
  if (!q) return true;
  const hay = `${item.q} ${item.a}`.toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

export default function CrimsonFaqs() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(() => new Set([faqCategories[0].items[0].id]));
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navRef = useRef<HTMLUListElement | null>(null);
  const beforeSearch = useRef<Set<string> | null>(null);

  const q = query.trim().toLowerCase();
  const visibleIds = useMemo(() => new Set(allFaqs.filter((f) => matches(f, q)).map((f) => f.id)), [q]);
  const shown = visibleIds.size;

  const onQuery = (value: string) => {
    const term = value.trim().toLowerCase();
    if (term) {
      // While searching, show the answers so the match is visible without extra clicks.
      if (!beforeSearch.current) beforeSearch.current = open;
      setOpen(new Set(allFaqs.filter((f) => matches(f, term)).map((f) => f.id)));
    } else if (beforeSearch.current) {
      // Search cleared: put the accordion back how the reader had it.
      setOpen(beforeSearch.current);
      beforeSearch.current = null;
    }
    setQuery(value);
  };

  const clear = useCallback(() => {
    if (beforeSearch.current) {
      setOpen(beforeSearch.current);
      beforeSearch.current = null;
    }
    setQuery("");
    inputRef.current?.focus();
  }, []);

  const setItemOpen = useCallback((id: string, isOpen: boolean) => {
    setOpen((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  // Open one answer and scroll to it, dropping any search that would hide it.
  const reveal = useCallback((id: string) => {
    if (!allFaqs.some((f) => f.id === id)) return;
    beforeSearch.current = null;
    setQuery("");
    setOpen((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    // Wait a frame so a cleared search has un-hidden the item before scrolling.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
  }, []);

  // The hero facts link to answers. Handle the click so a repeat click still re-opens a closed answer
  // (the hash doesn't change, so hashchange wouldn't fire).
  const pick = useCallback((id: string, e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    reveal(id);
  }, [reveal]);

  // Deep links: /faqs#some-question opens that answer and scrolls to it.
  useEffect(() => {
    const go = () => {
      let id = window.location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        return; // malformed escape such as #%E0%A4%A: ignore instead of crashing the page
      }
      reveal(id);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [reveal]);

  // Highlight the category in view.
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = 200; // just below the sticky header; anchor jumps land a group at ~110px
      // Only the sticky desktop sidebar defaults to the first category. On phones the pills scroll away
      // with the page, so a pre-selected first pill would read as an applied filter.
      let current: string | null = window.matchMedia("(min-width: 992px)").matches ? faqCategories[0].id : null;
      document.querySelectorAll<HTMLElement>("[data-cat]:not([hidden])").forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.dataset.cat ?? current;
      });
      setActiveCat(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // On phones the category list scrolls sideways; keep the active pill visible without moving the page.
  useEffect(() => {
    const list = navRef.current;
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const target = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [activeCat]);

  // Printing shows every answer.
  useEffect(() => {
    const onPrint = () => setOpen(new Set(allFaqs.map((f) => f.id)));
    window.addEventListener("beforeprint", onPrint);
    return () => window.removeEventListener("beforeprint", onPrint);
  }, []);

  return (
    <CrimsonShell>
      <PageHero
        crumb="FAQs"
        kicker="Questions and answers"
        title="Frequently asked questions"
        lead="What to expect when you work with The Crimson PR: media placements, scientific publications, pricing, timelines and how we fit in with your attorney."
        visual={<HeroVisual onPick={pick} />}
      />

      <section className="cr-section cr-faqpage" aria-label="Questions and answers">
        <div className="container">
          <div className="cr-faq-tools">
            <div className="cr-search">
              <label htmlFor="cr-faq-search" className="visually-hidden">Search questions</label>
              <i className="fas fa-search" aria-hidden="true" />
              <input
                id="cr-faq-search"
                ref={inputRef}
                type="search"
                maxLength={100}
                inputMode="search"
                autoComplete="off"
                placeholder="Search questions"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Escape" && query) { e.preventDefault(); clear(); } }}
              />
              {query && (
                <button type="button" className="cr-search__clear" onClick={clear} aria-label="Clear search">
                  <i className="fas fa-times" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="cr-faq-tools__count" role="status" aria-live="polite">
              {q ? `${shown} of ${allFaqs.length} questions` : `${allFaqs.length} questions`}
            </p>
          </div>

          <div className="row g-4 g-lg-5">
            <div className="col-lg-4">
              <nav className="cr-faq-nav" aria-label="FAQ categories">
                <ul ref={navRef}>
                  {faqCategories.map((c) => {
                    const count = c.items.filter((i) => visibleIds.has(i.id)).length;
                    return (
                      <li key={c.id} hidden={count === 0}>
                        <a href={`#${catAnchor(c.id)}`} aria-current={activeCat === c.id ? "location" : undefined}>
                          <span>{c.title}</span>
                          <span className="cr-faq-nav__count">{count}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="col-lg-8">
              {faqCategories.map((c, ci) => {
                const groupVisible = c.items.some((i) => visibleIds.has(i.id));
                return (
                  <section
                    key={c.id}
                    id={catAnchor(c.id)}
                    data-cat={c.id}
                    className="cr-faq-group cr-reveal"
                    aria-labelledby={`cr-cat-${c.id}`}
                    hidden={!groupVisible}
                  >
                    <div className="cr-faq-group__head">
                      <span className="cr-mono">{String(ci + 1).padStart(2, "0")}</span>
                      <h2 id={`cr-cat-${c.id}`} className="cr-h3">{c.title}</h2>
                    </div>
                    <div className="cr-accordion">
                      {c.items.map((f) => (
                        <details
                          key={f.id}
                          id={f.id}
                          className="cr-faq-item"
                          open={open.has(f.id)}
                          hidden={!visibleIds.has(f.id)}
                          onToggle={(e) => setItemOpen(f.id, e.currentTarget.open)}
                        >
                          <summary>
                            <span>{f.q}</span>
                            <span className="cr-accordion__icon" aria-hidden="true" />
                          </summary>
                          <p>{f.a}</p>
                          {f.contactActions && (
                            <div className="cr-faq-item__actions">
                              <a href={`mailto:${contact.email}`} className="cr-btn cr-btn--outline">Email us</a>
                              <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary">Book a free consultation</a>
                            </div>
                          )}
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })}

              {shown === 0 && (
                <div className="cr-faq-empty" role="status">
                  <h2 className="cr-h3">No questions match &ldquo;{query.trim()}&rdquo;</h2>
                  <p>Try a shorter word, or ask us directly. The first call is free.</p>
                  <div className="cr-faq-item__actions">
                    <button type="button" className="cr-btn cr-btn--outline" onClick={clear}>Clear search</button>
                    <a href={`mailto:${contact.email}`} className="cr-btn cr-btn--primary">Email us</a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="cr-section cr-faqhelp" aria-labelledby="cr-help-title">
        <div className="container">
          <div className="cr-head cr-head--center">
            <span className="cr-kicker cr-reveal">Still have a question?</span>
            <h2 id="cr-help-title" className="cr-h2 cr-reveal">Talk to a person</h2>
            <p className="cr-sub cr-reveal">Tell us your visa category and timeline and we will reply with a clear plan.</p>
          </div>
          <ul className="cr-help-cards" data-reveal-stagger>
            <li className="cr-reveal">
              <span className="cr-mono">Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <p>Send us your question and any details about your case.</p>
            </li>
            <li className="cr-reveal">
              <span className="cr-mono">Phone</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <p>Call or message us on WhatsApp.</p>
            </li>
            <li className="cr-reveal">
              <span className="cr-mono">Free consultation</span>
              <a href={contact.consultUrl} {...EXTERNAL}>Book a 30-minute call</a>
              <p>Walk through your case and get a custom offer.</p>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </CrimsonShell>
  );
}
