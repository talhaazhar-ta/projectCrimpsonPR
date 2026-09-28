import type { ReactNode } from "react";
import Link from "next/link";
import { contact, EXTERNAL } from "@/data/crimson-home";

type Props = {
  crumb: string;
  kicker: string;
  title: string;
  lead: string;
  visual?: ReactNode;
};

/** Header band for inner pages: breadcrumb, h1, lead, actions and an optional visual. */
export default function PageHero({ crumb, kicker, title, lead, visual }: Props) {
  return (
    <section className="cr-pagehero" aria-labelledby="cr-page-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className={visual ? "col-lg-7" : "col-lg-9"}>
            <nav className="cr-crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">{crumb}</li>
              </ol>
            </nav>
            <span className="cr-kicker cr-reveal">{kicker}</span>
            <h1 id="cr-page-title" className="cr-display cr-reveal">{title}</h1>
            <p className="cr-lead cr-reveal">{lead}</p>
            <div className="cr-hero__actions cr-reveal">
              <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary">Book a free consultation</a>
              <a href={contact.whatsappUrl} {...EXTERNAL} className="cr-btn cr-btn--link">
                Message us on WhatsApp <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          {visual && <div className="col-lg-5 cr-pagehero__visual cr-reveal">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
