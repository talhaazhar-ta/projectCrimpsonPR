import Image from "next/image";
import { contact, EXTERNAL, mediaOutlets } from "@/data/crimson-home";

export default function MediaOutlets() {
  return (
    <section className="cr-section cr-outlets" id="outlets" aria-labelledby="cr-outlets-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6 order-lg-2">
            <div className="cr-head mb-0">
              <span className="cr-kicker cr-reveal">Media PR articles</span>
              <h2 id="cr-outlets-title" className="cr-h2 cr-reveal">
                Get published in top media outlets
              </h2>
              {mediaOutlets.text.map((t) => <p key={t} className="cr-reveal">{t}</p>)}
              <ul className="cr-checks mt-4" data-reveal-stagger>
                {mediaOutlets.points.map((p) => <li key={p} className="cr-reveal">{p}</li>)}
              </ul>
              <div className="cr-hero__actions mt-4 mb-0 cr-reveal">
                <a href={contact.orderUrl} className="cr-btn cr-btn--primary">Get published</a>
                <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--link">
                  Ask which outlets fit you <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-lg-1">
            <figure className="cr-outlets__grid cr-reveal">
              <Image
                src="/assets/img/crimson/logos-pub.png"
                alt="Logos of 42 news outlets including Forbes, Reuters, Bloomberg, USA Today, Yahoo Finance, Business Insider and MarketWatch"
                width={576}
                height={403}
                sizes="(max-width: 991px) 92vw, 560px"
              />
              <figcaption className="cr-mono">40+ outlets · published in as little as 3 days</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
