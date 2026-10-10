import type { ReactNode } from "react";
import Link from "@/components/crimson/SiteLink";
import type { Feature } from "@/data/crimson-home";

type Props = {
  feature: Feature;
  /** Visual on the left, copy on the right (desktop). */
  reverse?: boolean;
  /** Section background. Default is the page ivory. */
  tone?: "paper" | "dark";
  visual?: ReactNode;
  /** Full-width content under the two columns, e.g. a diagram. */
  children?: ReactNode;
};

/** A service told as a magazine spread: headline and copy on one side, a visual and the service list on the other. */
export default function FeatureSection({ feature: f, reverse = false, tone, visual, children }: Props) {
  const titleId = `cr-${f.id}-title`;
  return (
    <section className={`cr-section cr-feat${tone ? ` cr-feat--${tone}` : ""}`} id={f.id} aria-labelledby={titleId}>
      <div className="container">
        <div className={`row g-4 g-lg-5 align-items-center${reverse ? " flex-lg-row-reverse" : ""}`}>
          <div className="col-lg-6">
            <span className="cr-kicker cr-reveal">{f.kicker}</span>
            <h2 id={titleId} className="cr-h2 cr-h2--xl cr-reveal">{f.title}</h2>
            <div className="cr-feat__text">
              {f.text.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
            </div>
            {f.platforms && (
              <ul className="cr-pills cr-feat__platforms cr-reveal" aria-label="Platforms">
                {f.platforms.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
            <div className="cr-hero__actions cr-reveal">
              <Link href={f.cta.href} className="cr-btn cr-btn--primary">{f.cta.label}</Link>
            </div>
            {f.note && <p className="cr-note cr-reveal">{f.note}</p>}
          </div>
          <div className="col-lg-6">
            <div className="cr-feat__side">
              {visual}
              {f.items && f.items.length > 0 && (
                <div className="cr-reveal">
                  {f.itemsLabel && <p className="cr-mono cr-feat__label">{f.itemsLabel}</p>}
                  <ul className="cr-taglist">
                    {f.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
