import Link from "@/components/crimson/SiteLink";
import { hero } from "@/data/crimson-home";
import { benefits, contact } from "@/data/crimson-site";
import ActionLink from "./ActionLink";
import { BenefitArc } from "./Visuals";

/** Home hero: one headline, two actions and the five reasons to choose the studio. */
export default function HeroEditorial() {
  return (
    <section className="cr-hero" aria-labelledby="cr-hero-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-md-7 cr-hero__copy">
            <span className="cr-kicker cr-reveal">{hero.kicker}</span>
            <h1 id="cr-hero-title" className="cr-display cr-display--xl cr-reveal">{hero.title}</h1>
            <p className="cr-lead cr-reveal">{hero.text[0]}</p>
            <p className="cr-hero__more cr-reveal">{hero.text[1]}</p>
            <div className="cr-hero__actions cr-reveal">
              <ActionLink href={contact.projectUrl} className="cr-btn cr-btn--primary">{hero.primary}</ActionLink>
              <Link href={hero.secondary.href} className="cr-btn cr-btn--link">
                {hero.secondary.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="col-md-5 cr-hero__visual cr-reveal">
            <BenefitArc items={benefits} label={hero.arcLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
