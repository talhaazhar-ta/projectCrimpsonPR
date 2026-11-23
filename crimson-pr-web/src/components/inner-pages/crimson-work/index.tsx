import Link from "@/components/crimson/SiteLink";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import CaseStudies from "@/components/crimson/CaseStudies";
import LogoMarquee from "@/components/crimson/LogoMarquee";
import IntegratedCampaign from "@/components/crimson/IntegratedCampaign";
import Testimonials from "@/components/crimson/Testimonials";
import CtaBand from "@/components/crimson/CtaBand";
import PostCard from "@/components/inner-pages/crimson-blog/PostCard";
import ClientList from "@/components/crimson/ClientList";
import { blogUrl, clientFeatures } from "@/data/crimson-blog";
import { workCta, workHero, workPress } from "@/data/crimson-work";

export default function CrimsonWork() {
  return (
    <CrimsonShell>
      <PageHero crumb="Our work" kicker={workHero.kicker} title={workHero.title} lead={workHero.lead} />

      {/* Shown once verified case studies exist. */}
      <CaseStudies filter />

      <ClientList />

      <section className="cr-section cr-press" id="press" aria-labelledby="cr-press-title">
        <div className="container">
          <div className="cr-carousel-head">
            <div className="cr-head mb-0">
              <span className="cr-kicker cr-reveal">{workPress.kicker}</span>
              <h2 id="cr-press-title" className="cr-h2 cr-reveal">{workPress.title}</h2>
              <p className="cr-sub cr-reveal mb-0">{workPress.text}</p>
            </div>
            <Link href={blogUrl} className="cr-btn cr-btn--link cr-reveal">All stories <span aria-hidden="true">→</span></Link>
          </div>
          <div className="cr-blog-grid cr-blog-grid--4" data-reveal-stagger>
            {clientFeatures.slice(0, 4).map((p) => (
              <div key={p.slug} className="cr-reveal"><PostCard post={p} /></div>
            ))}
          </div>
        </div>
      </section>

      <LogoMarquee />
      <IntegratedCampaign />
      <Testimonials />
      <CtaBand kicker={workCta.kicker} title={workCta.title} text={workCta.text} />
    </CrimsonShell>
  );
}
