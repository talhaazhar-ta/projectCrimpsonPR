import Link from "@/components/crimson/SiteLink";
import { audiencesHero, homeAudiences } from "@/data/crimson-audiences";

/** "Who we work with": the six audience cards. */
export default function AudienceGrid() {
  return (
    <section className="cr-section cr-audience" aria-labelledby="cr-audience-title">
      <div className="container">
        <div className="cr-head cr-head--center">
          <span className="cr-kicker cr-reveal">Who we work with</span>
          <h2 id="cr-audience-title" className="cr-h2 cr-h2--xl cr-reveal">{audiencesHero.title}</h2>
        </div>
        <ul className="cr-audience__grid" data-reveal-stagger>
          {homeAudiences.map((a, i) => (
            <li key={a.title} className="cr-audience__card cr-reveal">
              <span className="cr-audience__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="cr-h3"><Link href={a.href}>{a.title}</Link></h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
