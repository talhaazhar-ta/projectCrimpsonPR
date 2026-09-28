"use client";
import Image from "next/image";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import StatsBand from "@/components/crimson/StatsBand";
import ServicesIndex from "@/components/crimson/ServicesIndex";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import ProfileDevelopment from "@/components/crimson/ProfileDevelopment";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import { aboutCta, aboutFaqs, aboutHero, aboutStats, audiences, heroBadges, whatWeDo } from "@/data/crimson-about";

function HeroVisual() {
  return (
    <div className="cr-hero-academia cr-about-visual">
      <div className="cr-hero-academia__frame">
        <Image
          src="/assets/img/crimson/pub-lady.jpg"
          alt="Graduate in cap and gown resting on a stack of books"
          width={400}
          height={560}
          priority
          sizes="(max-width: 991px) 70vw, 360px"
        />
      </div>
      <ul className="cr-about-visual__badges" aria-label="The Crimson PR at a glance">
        {heroBadges.map((b, i) => (
          <li key={b.label} style={{ ["--i" as string]: i }}>
            <strong>{b.value}</strong>
            <span>{b.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CrimsonAbout() {
  return (
    <CrimsonShell>
      <PageHero
        crumb="About"
        kicker={aboutHero.kicker}
        title={aboutHero.title}
        lead={aboutHero.lead}
        visual={<HeroVisual />}
      />

      <section className="cr-section cr-whatwedo" aria-labelledby="cr-whatwedo-title">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <div className="cr-head cr-head--sticky">
                <span className="cr-kicker cr-reveal">{whatWeDo.kicker}</span>
                <h2 id="cr-whatwedo-title" className="cr-h2 cr-reveal">{whatWeDo.title}</h2>
                <ul className="cr-pills cr-reveal" aria-label="Visa categories we support">
                  {whatWeDo.visas.map((v) => <li key={v}>{v}</li>)}
                </ul>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="cr-prose">
                {whatWeDo.paragraphs.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cr-section cr-audience" aria-labelledby="cr-audience-title">
        <div className="container">
          <div className="cr-head cr-head--center">
            <span className="cr-kicker cr-reveal">Our clients</span>
            <h2 id="cr-audience-title" className="cr-h2 cr-reveal">Who we work with</h2>
          </div>
          <ul className="cr-audience__grid" data-reveal-stagger>
            {audiences.map((a) => (
              <li key={a.no} className="cr-audience__card cr-reveal">
                <span className="cr-audience__no">{a.no}</span>
                <h3 className="cr-h3">{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StatsBand items={aboutStats} />
      <ServicesIndex />
      <ProcessSteps />
      <ProfileDevelopment />
      <FaqAccordion items={aboutFaqs} />
      <CtaBand kicker={aboutCta.kicker} title={aboutCta.title} text={aboutCta.text} />
    </CrimsonShell>
  );
}
