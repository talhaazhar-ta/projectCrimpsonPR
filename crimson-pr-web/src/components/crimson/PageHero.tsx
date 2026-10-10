import type { ReactNode } from "react";
import Link from "@/components/crimson/SiteLink";
import { contact, cta, EXTERNAL } from "@/data/crimson-site";
import ActionLink from "./ActionLink";

type Crumb = { label: string; href: string };

type Props = {
  crumb: string;
  /** Pages between Home and this one. */
  trail?: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  visual?: ReactNode;
  /** Main action. Defaults to "Start a project". */
  primary?: { label: string; href: string };
};

/** Header band for inner pages: breadcrumb, h1, lead, actions and an optional visual. */
export default function PageHero({ crumb, trail = [], kicker, title, lead, visual, primary }: Props) {
  const main = primary ?? { label: cta.primary, href: contact.projectUrl };
  return (
    <section className="cr-pagehero" aria-labelledby="cr-page-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className={visual ? "col-lg-7" : "col-lg-10"}>
            <nav className="cr-crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                {trail.map((t) => <li key={t.href}><Link href={t.href}>{t.label}</Link></li>)}
                <li aria-current="page">{crumb}</li>
              </ol>
            </nav>
            <span className="cr-kicker cr-reveal">{kicker}</span>
            <h1 id="cr-page-title" className="cr-display cr-reveal">{title}</h1>
            <p className="cr-lead cr-reveal">{lead}</p>
            <div className="cr-hero__actions cr-reveal">
              <ActionLink href={main.href} className="cr-btn cr-btn--primary">{main.label}</ActionLink>
              {/* Never two buttons to the same place. */}
              {main.href !== contact.consultUrl && (
                <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--link">
                  {cta.secondary} <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </div>
          {visual && <div className="col-lg-5 cr-pagehero__visual cr-reveal">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
