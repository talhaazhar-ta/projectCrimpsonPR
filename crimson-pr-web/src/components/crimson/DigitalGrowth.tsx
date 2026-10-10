import Link from "@/components/crimson/SiteLink";
import { digitalGrowth } from "@/data/crimson-home";
import { funnelSteps } from "@/data/crimson-services";
import FlowDiagram from "./FlowDiagram";

/** Home section 06: social, paid and content as one growth system, with the funnel they feed. */
export default function DigitalGrowth() {
  return (
    <section className="cr-section cr-growth" id="digital-growth" aria-labelledby="cr-growth-title">
      <div className="container">
        <div className="cr-head cr-head--split">
          <div>
            <span className="cr-kicker cr-reveal">{digitalGrowth.kicker}</span>
            <h2 id="cr-growth-title" className="cr-h2 cr-h2--xl cr-reveal">{digitalGrowth.title}</h2>
          </div>
          <p className="cr-sub cr-reveal">{digitalGrowth.text}</p>
        </div>

        <ul className="cr-growth__grid" data-reveal-stagger>
          {digitalGrowth.columns.map((c) => (
            <li key={c.title} className="cr-growth__card cr-reveal">
              <span className="cr-mono">{c.title}</span>
              <h3 className="cr-h3">{c.headline}</h3>
              <ul className="cr-checks">
                {c.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <Link href={c.cta.href} className="cr-btn cr-btn--link">{c.cta.label} <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ul>

        <FlowDiagram steps={funnelSteps} label="From awareness to growth" variant="funnel" />
      </div>
    </section>
  );
}
