"use client";
import { useState } from "react";
import Link from "@/components/crimson/SiteLink";
import { globalMedia } from "@/data/crimson-home";
import { regions } from "@/data/crimson-media";
import WorldMap from "./WorldMap";

/** Home section 04: the global media network, with a map the visitor can explore by region. */
export default function GlobalMedia() {
  const [active, setActive] = useState(regions[0].id);
  const region = regions.find((r) => r.id === active) ?? regions[0];

  return (
    <section className="cr-section cr-gm" id="global-media" aria-labelledby="cr-gm-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-end cr-gm__head">
          <div className="col-lg-7">
            <span className="cr-kicker cr-reveal">{globalMedia.kicker}</span>
            <h2 id="cr-gm-title" className="cr-h2 cr-h2--xl cr-reveal">{globalMedia.title}</h2>
          </div>
          <div className="col-lg-5">
            <p className="cr-gm__statement cr-reveal">{globalMedia.statement}</p>
            <p className="cr-reveal">{globalMedia.text}</p>
          </div>
        </div>

        <div className="cr-gm__stage cr-reveal">
          <WorldMap active={active} onSelect={setActive} />
          <div className="cr-gm__panel">
            <ul className="cr-gm__regions" aria-label="Regions">
              {regions.map((r) => (
                <li key={r.id}>
                  <button type="button" aria-pressed={r.id === active} onClick={() => setActive(r.id)}>{r.name}</button>
                </li>
              ))}
            </ul>
            <p className="cr-gm__note" role="status">
              <strong>{region.name}.</strong> {region.text}
            </p>
          </div>
        </div>

        <div className="cr-gm__foot">
          <ul className="cr-gm__cats cr-reveal" aria-label="Media categories">
            {globalMedia.categories.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <Link href={globalMedia.cta.href} className="cr-btn cr-btn--primary cr-reveal">{globalMedia.cta.label}</Link>
        </div>
      </div>
    </section>
  );
}
