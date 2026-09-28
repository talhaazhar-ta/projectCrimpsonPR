import { contact, EXTERNAL } from "@/data/crimson-home";

export default function CtaBand() {
  return (
    <section className="cr-cta" aria-labelledby="cr-cta-title">
      <div className="container">
        <div className="cr-cta__inner cr-reveal">
          <span className="cr-kicker cr-kicker--light">Get published in just 3 days</span>
          <h2 id="cr-cta-title" className="cr-h2 cr-reveal">It&apos;s time to make your brand more known and trusted</h2>
          <p>
            A press release is the fastest way to build visibility and credibility. Get real attention, stronger SEO and
            the social proof your petition needs.
          </p>
          <div className="cr-cta__actions">
            <a href={contact.orderUrl} className="cr-btn cr-btn--light">Order now</a>
            <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--ghost">Book a free consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
