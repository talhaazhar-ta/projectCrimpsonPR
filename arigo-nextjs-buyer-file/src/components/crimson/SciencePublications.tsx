import Image from "next/image";
import { journals } from "@/data/crimson-home";

export default function SciencePublications() {
  return (
    <section className="cr-section cr-science" aria-labelledby="cr-science-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-end">
          <div className="col-lg-7">
            <div className="cr-head mb-0">
              <span className="cr-kicker cr-reveal">Scientific publications</span>
              <h2 id="cr-science-title" className="cr-h2 cr-reveal">Evidence of your authorship in scholarly publications</h2>
            </div>
          </div>
          <div className="col-lg-5">
            <p className="cr-sub mb-0 cr-reveal">
              Scientific publications share new ideas and findings with the research community through journals,
              where peers can evaluate them. We help you publish in indexed venues that matter for talent-based visas.
            </p>
          </div>
        </div>

        {/* Static row on desktop; the duplicate set turns it into a marquee on small screens. */}
        <div className="cr-journals cr-reveal">
          <ul className="cr-journals__track">
            {[...journals, ...journals].map((j, i) => (
              <li key={`${j.name}-${i}`} className={i >= journals.length ? "is-dup" : ""} aria-hidden={i >= journals.length ? true : undefined}>
                <Image src={j.src} alt={i >= journals.length ? "" : j.name} width={200} height={90} sizes="160px" />
              </li>
            ))}
          </ul>
        </div>

        <div className="cr-science__foot cr-reveal">
          <p className="cr-mono">300+ scientific publications supported</p>
          <a href="https://thecrimsonpr.com/scientific-publications/" className="cr-btn cr-btn--outline">Get publications</a>
        </div>
      </div>
    </section>
  );
}
