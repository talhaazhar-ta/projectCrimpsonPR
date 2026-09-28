import { services } from "@/data/crimson-home";

export default function ServicesIndex() {
  return (
    <section className="cr-section cr-services" id="services" aria-labelledby="cr-services-title">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <div className="cr-head cr-head--sticky">
              <span className="cr-kicker cr-reveal">Services</span>
              <h2 id="cr-services-title" className="cr-h2 cr-reveal">Services for immigration, academia and business</h2>
              <p className="cr-sub cr-reveal">Everything you need to build a strong, well-documented profile for your petition.</p>
            </div>
          </div>
          <div className="col-lg-8">
            <ol className="cr-index" data-reveal-stagger>
              {services.map((s) => (
                <li key={s.no} className="cr-reveal">
                  <a href={s.href} className="cr-index__row">
                    <span className="cr-index__no cr-mono">{s.no}</span>
                    <span className="cr-index__body">
                      <span className="cr-index__title">{s.title}</span>
                      <span className="cr-index__text">{s.text}</span>
                    </span>
                    <span className="cr-index__arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
