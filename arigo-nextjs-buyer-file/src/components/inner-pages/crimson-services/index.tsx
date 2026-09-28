import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import PathwaySelector from "@/components/crimson/PathwaySelector";
import StatsBand from "@/components/crimson/StatsBand";
import LogoMarquee from "@/components/crimson/LogoMarquee";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import ServiceDetail from "./ServiceDetail";
import { serviceDetails, serviceGlance, servicesCta, servicesFaqs, servicesHero } from "@/data/crimson-services";

function HeroVisual() {
  return (
    <aside className="cr-faq-glance" aria-labelledby="cr-svc-glance-title">
      <h2 id="cr-svc-glance-title" className="cr-faq-glance__title">What we cover</h2>
      <ul>
        {serviceGlance.map((g, i) => (
          <li key={g.href} style={{ ["--i" as string]: i }}>
            <a href={g.href}>
              <strong>{g.value}</strong>
              <span>{g.label}</span>
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default function CrimsonServices() {
  return (
    <CrimsonShell>
      <PageHero
        crumb="Service"
        kicker={servicesHero.kicker}
        title={servicesHero.title}
        lead={servicesHero.lead}
        visual={<HeroVisual />}
      />

      <nav className="cr-svc-jump" aria-label="Jump to a service">
        <div className="container">
          <ol>
            {serviceDetails.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="cr-mono">{s.no}</span> {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {serviceDetails.map((s, i) => <ServiceDetail key={s.id} s={s} alt={i % 2 === 1} />)}

      <PathwaySelector />
      <StatsBand />
      <LogoMarquee />
      <ProcessSteps />
      <FaqAccordion items={servicesFaqs} />
      <CtaBand kicker={servicesCta.kicker} title={servicesCta.title} text={servicesCta.text} showOrder={false} />
    </CrimsonShell>
  );
}
