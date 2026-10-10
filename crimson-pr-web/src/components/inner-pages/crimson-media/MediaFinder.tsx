"use client";
import { useState } from "react";
import WorldMap from "@/components/crimson/WorldMap";
import { formats, industries, mediaFinder, regions } from "@/data/crimson-media";
import { contact, EXTERNAL } from "@/data/crimson-site";

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

type GroupProps = { title: string; options: string[]; picked: string[]; onPick: (v: string) => void };

function Group({ title, options, picked, onPick }: GroupProps) {
  return (
    <fieldset className="cr-finder__group">
      <legend className="cr-mono">{title}</legend>
      <ul className="cr-blog-cats">
        {options.map((o) => (
          <li key={o}>
            <button type="button" aria-pressed={picked.includes(o)} onClick={() => onPick(o)}>{o}</button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

/**
 * Region, industry and format filters. There is no outlet database behind them: the selection
 * helps the visitor frame what they want before booking a call with the team.
 */
export default function MediaFinder() {
  const [region, setRegion] = useState<string[]>([]);
  const [industry, setIndustry] = useState<string[]>([]);
  const [format, setFormat] = useState<string[]>([]);

  const regionNames = regions.filter((r) => region.includes(r.id)).map((r) => r.name);
  // The map highlights the region picked last.
  const active = region[region.length - 1] ?? null;
  const focus = regions.find((r) => r.id === active);
  const count = region.length + industry.length + format.length;

  const reset = () => { setRegion([]); setIndustry([]); setFormat([]); };

  return (
    <section className="cr-section cr-finder" id="finder" aria-labelledby="cr-finder-title">
      <div className="container">
        <div className="cr-head cr-head--split">
          <div>
            <span className="cr-kicker cr-reveal">{mediaFinder.kicker}</span>
            <h2 id="cr-finder-title" className="cr-h2 cr-h2--xl cr-reveal">{mediaFinder.title}</h2>
          </div>
          <p className="cr-sub cr-reveal">{mediaFinder.text}</p>
        </div>

        <div className="row g-4 g-lg-5">
          <div className="col-lg-7">
            <div className="cr-finder__map cr-reveal">
              <WorldMap active={active} onSelect={(id) => setRegion((r) => toggle(r, id))} />
              <p className="cr-gm__note" role="status">
                {focus ? <><strong>{focus.name}.</strong> {focus.text}</> : "Choose a region on the map or from the list."}
              </p>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="cr-finder__filters cr-reveal">
              <Group
                title="By region"
                options={regions.map((r) => r.name)}
                picked={regionNames}
                onPick={(name) => setRegion((r) => toggle(r, regions.find((x) => x.name === name)?.id ?? ""))}
              />
              <Group title="By industry" options={industries} picked={industry} onPick={(v) => setIndustry((l) => toggle(l, v))} />
              <Group title="By format" options={formats} picked={format} onPick={(v) => setFormat((l) => toggle(l, v))} />
            </div>
          </div>
        </div>

        <div className="cr-finder__foot cr-reveal">
          <p role="status">
            {count
              ? [regionNames.join(", "), industry.join(", "), format.join(", ")].filter(Boolean).join(" · ")
              : "Nothing selected yet. You can also book a call without choosing."}
          </p>
          <div className="cr-finder__actions">
            {count > 0 && <button type="button" className="cr-btn cr-btn--link" onClick={reset}>Clear selection</button>}
            <a href={contact.projectUrl} {...EXTERNAL} className="cr-btn cr-btn--primary">{mediaFinder.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
