import { process } from "@/data/crimson-home";

export default function ProcessSteps() {
  return (
    <section className="cr-section cr-process" aria-labelledby="cr-process-title">
      <div className="container">
        <div className="cr-head cr-head--center">
          <span className="cr-kicker cr-reveal">Our process</span>
          <h2 id="cr-process-title" className="cr-h2 cr-reveal">How we work with you</h2>
        </div>
        <ol className="cr-steps cr-reveal" data-reveal-stagger>
          {process.map((p, i) => (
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
