import { stats as homeStats } from "@/data/crimson-home";
import CountUp from "./CountUp";

type Stat = { value: number; suffix: string; label: string };

export default function StatsBand({ items = homeStats }: { items?: Stat[] }) {
  return (
    <section className="cr-stats" aria-label="The Crimson PR in numbers">
      <div className="container">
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
