import Image from "next/image";
import { contact, EXTERNAL } from "@/data/crimson-home";
import type { ServiceDetail as Service } from "@/data/crimson-services";

function Visual({ s }: { s: Service }) {
  if (s.figure === "outlets") {
    return (
      <figure className="cr-svc__figure cr-reveal">
        <Image
          src="/assets/img/crimson/logos-pub.png"
          alt="Logos of news outlets including Forbes, Reuters, Bloomberg, USA Today and Yahoo Finance"
          width={576}
          height={403}
          sizes="(max-width: 991px) 92vw, 460px"
        />
        <figcaption className="cr-mono">40+ outlets · published in as little as 3 days</figcaption>
      </figure>
    );
  }
  if (s.figure === "book") {
    return (
      <div className="cr-book cr-svc__book cr-reveal">
        <Image src="/assets/img/crimson/book.png" alt="" width={370} height={480} sizes="(max-width: 991px) 60vw, 300px" />
      </div>
    );
  }
  if (s.images?.length) {
    return (
      <ul className="cr-svc__logos cr-reveal" aria-label="Journals and indexes" style={{ ["--n" as string]: s.images.length }}>
        {s.images.map((img) => (
          <li key={img.src}>
            <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="160px" />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="cr-svc__mark cr-reveal" aria-hidden="true">
      <span>{s.no}</span>
      <em>{s.kicker}</em>
    </div>
  );
}

export default function ServiceDetail({ s, alt }: { s: Service; alt: boolean }) {
  const titleId = `${s.id}-title`;
  return (
    <section className={`cr-section cr-svc${alt ? " cr-svc--alt" : ""}`} id={s.id} aria-labelledby={titleId}>
      <div className="container">
        <div className={`row g-4 g-lg-5 align-items-start${alt ? " flex-lg-row-reverse" : ""}`}>
          <div className="col-lg-7">
            <span className="cr-svc__no cr-reveal" aria-hidden="true">{s.no}</span>
            <span className="cr-kicker cr-reveal">{s.kicker}</span>
            <h2 id={titleId} className="cr-h2 cr-reveal">{s.title}</h2>
            <div className="cr-prose cr-svc__prose">
              {s.intro.map((p) => <p key={p} className="cr-reveal">{p}</p>)}
            </div>
            <ul className="cr-checks cr-svc__checks" data-reveal-stagger>
              {s.points.map((p) => <li key={p} className="cr-reveal">{p}</li>)}
            </ul>
            <div className="cr-hero__actions cr-reveal">
              <a href={s.href} className="cr-btn cr-btn--primary">{s.cta}</a>
              <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--link">
                Book a free consultation <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="cr-svc__side">
              <Visual s={s} />
              <div className="cr-reveal">
                <div className="cr-mono cr-panel__label">Best for</div>
                <ul className="cr-pills">
                  {s.bestFor.map((v) => <li key={v}>{v}</li>)}
                </ul>
              </div>
              <blockquote className="cr-svc__qa cr-reveal">
                <p className="cr-svc__q">{s.qa.q}</p>
                <p>{s.qa.a}</p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
