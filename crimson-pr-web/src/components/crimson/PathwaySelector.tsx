"use client";
import { KeyboardEvent, useRef, useState } from "react";
import { pathways } from "@/data/crimson-home";

export default function PathwaySelector() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = pathways[active];

  // Arrow-key navigation per the WAI-ARIA tabs pattern.
  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = (active + dir + pathways.length) % pathways.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="cr-section cr-pathway" id="pathways" aria-labelledby="cr-pathway-title">
      <div className="container">
        <div className="cr-head">
          <span className="cr-kicker cr-reveal">Find your service</span>
          <h2 id="cr-pathway-title" className="cr-h2 cr-reveal">Which visa are you applying for?</h2>
          <p className="cr-sub cr-reveal">Select your visa category to see the evidence it requires and how we can help you build it.</p>
        </div>

        <div className="cr-tabs cr-reveal" role="tablist" aria-label="Visa categories" onKeyDown={onKey}>
          {pathways.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${t.id}`}
              tabIndex={i === active ? 0 : -1}
              className="cr-tab"
              onClick={() => setActive(i)}
            >
              {t.tab}
            </button>
          ))}
        </div>

        {/* The reveal wrapper is static; only the inner panel is re-keyed. A re-keyed
            `.cr-reveal` would be a new node the observer never sees, so it would stay hidden. */}
        <div className="cr-reveal">
          <div className="cr-panel" role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} key={p.id}>
            <div className="row g-4 g-lg-5">
              <div className="col-lg-5">
                <h3 className="cr-h3">{p.title}</h3>
                <p>{p.intro}</p>
                <a href={p.cta.href} className="cr-btn cr-btn--primary mt-2">{p.cta.label}</a>
              </div>
              <div className="col-lg-4 col-md-7">
                <div className="cr-mono cr-panel__label">Evidence it asks for</div>
                <ul className="cr-checks">
                  {p.criteria.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <div className="col-lg-3 col-md-5">
                <div className="cr-mono cr-panel__label">How we help</div>
                <ul className="cr-pills">
                  {p.services.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
