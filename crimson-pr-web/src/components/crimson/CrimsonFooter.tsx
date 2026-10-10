import Link from "@/components/crimson/SiteLink";
import { contact, cta, EXTERNAL, footerCompany, footerServices, formsBase, statement, tagline } from "@/data/crimson-site";
import ActionLink from "./ActionLink";
import CrimsonLogo from "./CrimsonLogo";
import SubscribeForm from "./SubscribeForm";
import ThemeToggle from "./ThemeToggle";

export default function CrimsonFooter() {
  return (
    <footer className="cr-footer">
      <div className="container">
        <div className="cr-footer__lead">
          <p className="cr-footer__statement">{statement}</p>
          <ActionLink href={contact.projectUrl} className="cr-btn cr-btn--light">{cta.primary}</ActionLink>
        </div>

        <div className="row g-4 g-lg-5">
          <div className="col-lg-3">
            <CrimsonLogo variant="masthead" className="cr-footer__logo" />
            <p className="cr-footer__tagline cr-mono">{tagline}</p>
            <ul className="cr-footer__links">
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li><a href={contact.consultUrl} {...EXTERNAL}>{cta.secondary}</a></li>
            </ul>
            {contact.socials.length > 0 && (
              <ul className="cr-footer__social">
                {contact.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} {...EXTERNAL} aria-label={`${s.label} (opens in a new tab)`}><i className={s.icon} aria-hidden="true" /></a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="col-lg-2 col-sm-4">
            <h3 className="cr-footer__title cr-mono">Company</h3>
            <ul className="cr-footer__links">
              {footerCompany.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-lg-3 col-sm-8">
            <h3 className="cr-footer__title cr-mono">Services</h3>
            <ul className="cr-footer__links cr-footer__links--2">
              {footerServices.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-lg-4">
            <h3 className="cr-footer__title cr-mono">The Crimson Edit</h3>
            <p className="cr-footer__note">
              PR, media, influence and personal brand. Notes from our studio{formsBase ? ", sent occasionally" : ""}.
            </p>
            {formsBase ? <SubscribeForm /> : <Link href="/insights" className="cr-btn cr-btn--ghost">Read the latest</Link>}
          </div>
        </div>

        <div className="cr-footer__bottom">
          <p>© 2026 The Crimson PR by CrimsonMark LLC. All rights reserved.</p>
          <ThemeToggle labelled />
          <p className="cr-footer__disclaimer">
            The Crimson PR is a PR and marketing studio, not a law firm, and does not provide legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
