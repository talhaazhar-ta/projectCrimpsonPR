import { contact, EXTERNAL } from "@/data/crimson-home";

const defaults = {
  kicker: "Get published in just 3 days",
  title: "It's time to make your brand more known and trusted",
  text: "A press release is the fastest way to build visibility and credibility. Get real attention, stronger SEO and the social proof your petition needs.",
};

type Props = { kicker?: string; title?: string; text?: string; showOrder?: boolean };

export default function CtaBand({ kicker, title, text, showOrder = true }: Props) {
  return (
    <section className="cr-cta" aria-labelledby="cr-cta-title">
      <div className="container">
        <div className="cr-cta__inner cr-reveal">
          <span className="cr-kicker cr-kicker--light">{kicker ?? defaults.kicker}</span>
          <h2 id="cr-cta-title" className="cr-h2 cr-reveal">{title ?? defaults.title}</h2>
          <p>{text ?? defaults.text}</p>
          <div className="cr-cta__actions">
            {showOrder && <a href={contact.orderUrl} className="cr-btn cr-btn--light">Order now</a>}
            <a href={contact.consultUrl} {...EXTERNAL} className={`cr-btn ${showOrder ? "cr-btn--ghost" : "cr-btn--light"}`}>Book a free consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
