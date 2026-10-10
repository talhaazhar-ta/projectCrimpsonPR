import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import FlowDiagram from "@/components/crimson/FlowDiagram";
import CaseStudies from "@/components/crimson/CaseStudies";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import ActionLink from "@/components/crimson/ActionLink";
import { contact } from "@/data/crimson-site";
import {
  getService, legacyVisaServices, pipelineSteps, serviceHref, serviceNeighbours, type Service,
} from "@/data/crimson-services";
import ServiceVisual from "./ServiceVisual";

const diagrams = {
  pipeline: { steps: pipelineSteps, label: "From microphone to audience", variant: "line" as const, title: "From microphone to audience" },
};

/** One page per service, built from crimson-services.ts. */
export default function CrimsonService({ service: s }: { service: Service }) {
  const primary = { label: s.cta, href: contact.projectUrl };
  const related = s.related.map(getService).filter((r): r is Service => Boolean(r));
  const diagram = s.diagram ? diagrams[s.diagram] : null;
  const { prev, next } = serviceNeighbours(s.slug);
  // The hero already carries the first paragraph, so the section below continues from the second.
  const more = s.description.length > 1 ? s.description.slice(1) : [s.summary];

  return (
    <CrimsonShell>
      <PageHero
        crumb={s.navLabel}
        trail={[{ label: "What we do", href: "/services" }]}
        kicker={s.title}
        title={s.headline}
        lead={s.description[0]}
        primary={primary}
        visual={<ServiceVisual visual={s.visual} />}
      />

      <section className="cr-section cr-svc cr-svc--alt" aria-labelledby="cr-svc-title">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <div className="cr-head cr-head--sticky">
                <span className="cr-kicker cr-reveal">What is included</span>
                <h2 id="cr-svc-title" className="cr-h2 cr-reveal">{s.title}</h2>
                <div className="cr-prose">
                  {more.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
                </div>
                {s.platforms && (
                  <ul className="cr-pills cr-svc__pills cr-reveal" aria-label="Platforms">
                    {s.platforms.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                {s.disclaimer && <p className="cr-note cr-reveal">{s.disclaimer}</p>}
              </div>
            </div>
            <div className="col-lg-7">
              {s.audience && (
                <div className="cr-svc__block cr-reveal">
                  <p className="cr-mono cr-panel__label">{s.audienceLabel ?? "For"}</p>
                  <ul className="cr-pills">
                    {s.audience.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                </div>
              )}
              {s.groups && (
                <dl className="cr-svc__groups" data-reveal-stagger>
                  {s.groups.map((g) => (
                    <div key={g.title} className="cr-reveal">
                      <dt>{g.title}</dt>
                      <dd>{g.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {s.items.length > 0 && (
                <div className="cr-svc__block">
                  <p className="cr-mono cr-panel__label cr-reveal">{s.itemsLabel ?? "Services include"}</p>
                  <ul className="cr-checks cr-checks--2" data-reveal-stagger>
                    {s.items.map((item) => <li key={item} className="cr-reveal">{item}</li>)}
                  </ul>
                </div>
              )}
              <div className="cr-hero__actions cr-reveal">
                <ActionLink href={primary.href} className="cr-btn cr-btn--primary">{primary.label}</ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {diagram && (
        <section className="cr-section cr-svc-diagram" aria-labelledby="cr-svc-diagram-title">
          <div className="container">
            <div className="cr-head cr-head--center">
              <span className="cr-kicker cr-reveal">How it connects</span>
              <h2 id="cr-svc-diagram-title" className="cr-h2 cr-reveal">{diagram.title}</h2>
            </div>
            <FlowDiagram steps={diagram.steps} label={diagram.label} variant={diagram.variant} />
          </div>
        </section>
      )}

      {s.slug === "media-for-visa" && (
        <section className="cr-section cr-legacy" id={legacyVisaServices.id} aria-labelledby="cr-legacy-title">
          <div className="container">
            <div className="cr-head">
              <span className="cr-kicker cr-reveal">For applicants</span>
              <h2 id="cr-legacy-title" className="cr-h2 cr-reveal">{legacyVisaServices.title}</h2>
              <p className="cr-sub cr-reveal">{legacyVisaServices.text}</p>
            </div>
            <ul className="cr-legacy__grid" data-reveal-stagger>
              {legacyVisaServices.items.map((l) => (
                <li key={l.title} className="cr-reveal">
                  <h3 className="cr-h3">{l.title}</h3>
                  <p>{l.text}</p>
                </li>
              ))}
            </ul>
            <p className="cr-legacy__more cr-reveal">
              <Link href="/us-visa-media" className="cr-btn cr-btn--link">
                U.S. immigration and professional visibility <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>
      )}

      <CaseStudies service={s.slug} limit={3} kicker="Our work" title="Related case studies" />
      <ProcessSteps />
      <FaqAccordion items={s.faqs} />

      {related.length > 0 && (
        <section className="cr-section cr-related" aria-labelledby="cr-related-title">
          <div className="container">
            <div className="cr-head">
              <span className="cr-kicker cr-reveal">Works well with</span>
              <h2 id="cr-related-title" className="cr-h2 cr-reveal">Related services</h2>
            </div>
            <ol className="cr-index" data-reveal-stagger>
              {related.map((r) => (
                <li key={r.slug} className="cr-reveal">
                  <Link href={serviceHref(r.slug)} className="cr-index__row">
                    <span className="cr-index__no cr-mono">{r.no}</span>
                    <span className="cr-index__body">
                      <span className="cr-index__title">{r.title}</span>
                      <span className="cr-index__text">{r.summary}</span>
                    </span>
                    <span className="cr-index__arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <nav className="cr-svcnav" aria-label="More services">
        <div className="container">
          <div className="cr-postnav">
            <Link href={serviceHref(prev.slug)} rel="prev" className="cr-postnav__prev">
              <span className="cr-mono">Previous service</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link href={serviceHref(next.slug)} rel="next" className="cr-postnav__next">
              <span className="cr-mono">Next service</span>
              <strong>{next.title}</strong>
            </Link>
          </div>
        </div>
      </nav>

      <CtaBand kicker={s.title} title={s.headline} text="Tell us what you're building, launching or trying to make visible." primary={primary} />
    </CrimsonShell>
  );
}
