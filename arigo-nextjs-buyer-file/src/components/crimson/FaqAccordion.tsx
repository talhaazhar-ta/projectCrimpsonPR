import { contact, EXTERNAL, faqs } from "@/data/crimson-home";

export default function FaqAccordion() {
  return (
    <section className="cr-section cr-faq" id="faqs" aria-labelledby="cr-faq-title">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <div className="cr-head">
              <span className="cr-kicker cr-reveal">FAQs</span>
              <h2 id="cr-faq-title" className="cr-h2 cr-reveal">Frequently asked questions</h2>
              <p className="cr-sub cr-reveal">Still unsure? Talk it through with us. The first call is free.</p>
              <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--outline">Ask us directly</a>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="cr-accordion" data-reveal-stagger>
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="cr-reveal">
                  <summary>
                    <span>{f.q}</span>
                    <span className="cr-accordion__icon" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
