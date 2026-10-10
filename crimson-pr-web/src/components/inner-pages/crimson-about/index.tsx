import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import StatsBand from "@/components/crimson/StatsBand";
import AudienceGrid from "@/components/crimson/AudienceGrid";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import TeamGrid from "@/components/crimson/TeamGrid";
import Testimonials from "@/components/crimson/Testimonials";
import CtaBand from "@/components/crimson/CtaBand";
import { Equation } from "@/components/crimson/Visuals";
import { aboutCta, aboutEquation, aboutHero, aboutStory, pillars, pillarsHead } from "@/data/crimson-about";

export default function CrimsonAbout() {
  return (
    <CrimsonShell>
      <PageHero crumb="About" kicker={aboutHero.kicker} title={aboutHero.title} lead={aboutHero.lead} />

      <section className="cr-section cr-whatwedo cr-svc--alt" aria-labelledby="cr-story-title">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <div className="cr-head cr-head--sticky">
                <span className="cr-kicker cr-reveal">{aboutStory.kicker}</span>
                <h2 id="cr-story-title" className="cr-h2 cr-h2--xl cr-reveal">{aboutStory.title}</h2>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="cr-prose">
                {aboutStory.paragraphs.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
              </div>
              <p className="cr-mono cr-about__label cr-reveal">{aboutStory.equationLabel}</p>
              <Equation terms={aboutEquation} />
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="cr-section cr-pillars" aria-labelledby="cr-pillars-title">
        <div className="container">
          <div className="cr-head">
            <span className="cr-kicker cr-reveal">{pillarsHead.kicker}</span>
            <h2 id="cr-pillars-title" className="cr-h2 cr-h2--xl cr-reveal">{pillarsHead.title}</h2>
          </div>
          <ul className="cr-pillars__grid" data-reveal-stagger>
            {pillars.map((p) => (
              <li key={p.title} className="cr-reveal">
                <Link href={p.href}>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AudienceGrid />
      <ProcessSteps />
      {/* Shown once real team members and testimonials exist. */}
      <TeamGrid />
      <Testimonials />
      <CtaBand kicker={aboutCta.kicker} title={aboutCta.title} text={aboutCta.text} />
    </CrimsonShell>
  );
}
