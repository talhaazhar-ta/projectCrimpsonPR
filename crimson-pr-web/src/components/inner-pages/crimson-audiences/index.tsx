import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import Testimonials from "@/components/crimson/Testimonials";
import CtaBand from "@/components/crimson/CtaBand";
import { audiences, audiencesCta, audiencesHero } from "@/data/crimson-audiences";
import { getService, serviceHref, type Service } from "@/data/crimson-services";

export default function CrimsonAudiences() {
  return (
    <CrimsonShell>
      <PageHero crumb="Who we help" kicker={audiencesHero.kicker} title={audiencesHero.title} lead={audiencesHero.lead} />

      <nav className="cr-svc-jump" aria-label="Jump to an audience">
        <div className="container">
          <ol>
            {audiences.map((a, i) => (
              <li key={a.id}>
                <a href={`#${a.id}`}><span className="cr-mono">{String(i + 1).padStart(2, "0")}</span> {a.title}</a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {audiences.map((a, i) => {
        const picks = a.services.map(getService).filter((s): s is Service => Boolean(s));
        return (
          <section key={a.id} id={a.id} className={`cr-section cr-who${i % 2 ? " cr-who--alt" : ""}`} aria-labelledby={`${a.id}-title`}>
            <div className="container">
              <div className="row g-4 g-lg-5">
                <div className="col-lg-6">
                  <span className="cr-svc__no cr-reveal" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${a.id}-title`} className="cr-h2 cr-reveal">{a.title}</h2>
                  <p className="cr-who__line cr-reveal">{a.line}</p>
                  <p className="cr-reveal">{a.text}</p>
                </div>
                <div className="col-lg-6">
                  <p className="cr-mono cr-panel__label cr-reveal">Where we usually start</p>
                  <ul className="cr-who__services" data-reveal-stagger>
                    {picks.map((s) => (
                      <li key={s.slug} className="cr-reveal">
                        <Link href={serviceHref(s.slug)}>
                          <strong>{s.navLabel}</strong>
                          <span>{s.summary}</span>
                          <i className="fas fa-arrow-right" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ProcessSteps />
      <Testimonials />
      <CtaBand kicker={audiencesCta.kicker} title={audiencesCta.title} text={audiencesCta.text} />
    </CrimsonShell>
  );
}
