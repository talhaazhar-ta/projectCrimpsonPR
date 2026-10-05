import { approach } from "@/data/crimson-home";

type Step = { no: string; title: string; text: string };

type Props = {
  items?: Step[];
  kicker?: string;
  title?: string;
};

export default function ProcessSteps({ items = approach.steps, kicker = approach.kicker, title = approach.title }: Props) {
  const variant = items.length === 3 ? " cr-steps--3" : items.length === 5 ? " cr-steps--5" : "";
  return (
    <section className="cr-section cr-process" aria-labelledby="cr-process-title">
      <div className="container">
        <div className="cr-head cr-head--center">
          <span className="cr-kicker cr-reveal">{kicker}</span>
          <h2 id="cr-process-title" className="cr-h2 cr-reveal">{title}</h2>
        </div>
        <ol className={`cr-steps cr-reveal${variant}`} data-reveal-stagger>
          {items.map((p, i) => (
            <li key={p.no} className="cr-step" style={{ ["--i" as string]: i }}>
              <span className="cr-step__no">{p.no}</span>
              <h3 className="cr-step__title">{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
