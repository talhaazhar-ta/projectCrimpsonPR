import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import ActionLink from "@/components/crimson/ActionLink";
import { contact } from "@/data/crimson-site";
import { usVisaFaqs, usVisaHero, usVisaLegal, usVisaPillars, usVisaRole, usVisaWho } from "@/data/crimson-visa";

const primary = { label: usVisaHero.cta, href: contact.projectUrl };

export default function CrimsonUsVisa() {
  return (
    <CrimsonShell>
      <PageHero
        crumb="U.S. visa media"
        trail={[{ label: "Media for Visa & Immigration", href: "/media-for-visa" }]}
        kicker={usVisaHero.kicker}
        title={usVisaHero.title}
        lead={usVisaHero.lead}
        primary={primary}
      />

      <section className="cr-section cr-svc cr-svc--alt" aria-labelledby="cr-role-title">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <div className="cr-head cr-head--sticky">
                <span className="cr-kicker cr-reveal">{usVisaRole.kicker}</span>
                <h2 id="cr-role-title" className="cr-h2 cr-reveal">{usVisaRole.title}</h2>
                <ul className="cr-pills cr-reveal" aria-label="Who this is for">
                  {usVisaWho.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="cr-prose">
                {usVisaRole.paragraphs.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
              </div>
              <dl className="cr-svc__groups" data-reveal-stagger>
                {usVisaPillars.map((p) => (
                  <div key={p.title} className="cr-reveal">
                    <dt>{p.title}</dt>
                    <dd>{p.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="cr-hero__actions cr-reveal">
                <ActionLink href={primary.href} className="cr-btn cr-btn--primary">{primary.label}</ActionLink>
                <Link href="/media-for-visa" className="cr-btn cr-btn--link">
                  See the visa media service <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cr-section cr-legal" aria-labelledby="cr-legal-title">
        <div className="container">
          <div className="cr-legal__box cr-reveal">
            <h2 id="cr-legal-title" className="cr-mono">{usVisaLegal.title}</h2>
            {usVisaLegal.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <FaqAccordion items={usVisaFaqs} />
      <CtaBand kicker={usVisaHero.kicker} title="Talk to our media team" text="Tell us about your field and your professional story. We will explain how we can help, and where we cannot." primary={primary} />
    </CrimsonShell>
  );
}
