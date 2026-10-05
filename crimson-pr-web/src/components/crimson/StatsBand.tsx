import { stats as siteStats } from "@/data/crimson-site";
import CountUp from "./CountUp";

type Stat = { value: number; suffix: string; label: string };
type Props = { items?: Stat[]; kicker?: string; title?: string; text?: string };

export default function StatsBand({ items = siteStats, kicker, title, text }: Props) {
  return (
    <section className="cr-stats" aria-label={title ? undefined : "The Crimson PR in numbers"} aria-labelledby={title ? "cr-stats-title" : undefined}>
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
            <div key={s.label} className="cr-stats__item cr-reveal">
              <dt className="cr-mono">{s.label}</dt>
              <dd className="cr-stats__value"><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
