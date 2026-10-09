import { benefits } from "@/data/crimson-site";

type Item = { title: string; text: string };
type Props = { items?: Item[]; kicker?: string; title?: string; text?: string };

export default function StatsBand({ items = benefits, kicker, title, text }: Props) {
  return (
    <section className="cr-stats" aria-label={title ? undefined : "Why The Crimson PR"} aria-labelledby={title ? "cr-stats-title" : undefined}>
      <div className="container">
        {title && (
          <div className="cr-stats__head">
            <div>
              {kicker && <span className="cr-kicker cr-kicker--light cr-reveal">{kicker}</span>}
              <h2 id="cr-stats-title" className="cr-h2 cr-reveal">{title}</h2>
            </div>
            {text && <p className="cr-reveal">{text}</p>}
          </div>
        )}
        <dl className="cr-stats__grid" data-reveal-stagger>
          {items.map((s) => (
            <div key={s.title} className="cr-stats__item cr-reveal">
              <dt className="cr-stats__value">{s.title}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
