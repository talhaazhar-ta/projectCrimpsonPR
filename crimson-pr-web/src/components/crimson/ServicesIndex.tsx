import Link from "@/components/crimson/SiteLink";
import { whatWeDo } from "@/data/crimson-home";

type Card = { no: string; title: string; text: string; href: string };
type Props = {
  kicker?: string;
  title?: string;
  text?: string[];
  cards?: Card[];
  all?: { label: string; href: string } | null;
  /** `list`: heading beside a ruled list. `cards`: heading above a grid of cards (home page). */
  layout?: "list" | "cards";
};

export default function ServicesIndex({
  kicker = whatWeDo.kicker,
  title = whatWeDo.title,
  text = whatWeDo.text,
  cards = whatWeDo.cards,
  all = whatWeDo.all,
  layout = "list",
}: Props) {
  if (layout === "cards") {
    return (
      <section className="cr-section cr-services" id="services" aria-labelledby="cr-services-title">
        <div className="container">
          <div className="cr-head cr-head--split">
            <div>
              <span className="cr-kicker cr-reveal">{kicker}</span>
              <h2 id="cr-services-title" className="cr-h2 cr-h2--xl cr-reveal">{title}</h2>
            </div>
            <div>
              {text.map((p) => <p key={p} className="cr-sub cr-reveal">{p}</p>)}
            </div>
          </div>
          <ol className="cr-cards" data-reveal-stagger>
            {cards.map((s) => (
              <li key={s.no} className="cr-reveal">
                <Link href={s.href} className="cr-card">
                  <span className="cr-card__no cr-mono">{s.no}</span>
                  <span className="cr-card__title">{s.title}</span>
                  <span className="cr-card__text">{s.text}</span>
                  <span className="cr-card__arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
          {all && (
            <p className="cr-cards__all cr-reveal">
              <Link href={all.href} className="cr-btn cr-btn--outline">{all.label}</Link>
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="cr-section cr-services" id="services" aria-labelledby="cr-services-title">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <div className="cr-head cr-head--sticky">
              <span className="cr-kicker cr-reveal">{kicker}</span>
              <h2 id="cr-services-title" className="cr-h2 cr-reveal">{title}</h2>
              {text.map((p) => <p key={p} className="cr-sub cr-reveal">{p}</p>)}
              {all && (
                <Link href={all.href} className="cr-btn cr-btn--outline cr-reveal">{all.label}</Link>
              )}
            </div>
          </div>
          <div className="col-lg-8">
            <ol className="cr-index" data-reveal-stagger>
              {cards.map((s) => (
                <li key={s.no} className="cr-reveal">
                  <Link href={s.href} className="cr-index__row">
                    <span className="cr-index__no cr-mono">{s.no}</span>
                    <span className="cr-index__body">
                      <span className="cr-index__title">{s.title}</span>
                      <span className="cr-index__text">{s.text}</span>
                    </span>
                    <span className="cr-index__arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
