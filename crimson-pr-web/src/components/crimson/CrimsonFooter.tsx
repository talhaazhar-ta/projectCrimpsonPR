import Image from "next/image";
import { contact, EXTERNAL, services } from "@/data/crimson-home";
import SubscribeForm from "./SubscribeForm";

const offerings = [
  "Business plans for E-2, EB-2 NIW and L-1",
  "Media and publications for O-1, EB-1 and EB-2",
  "Scientific publications for academia and talent-based visas",
];

export default function CrimsonFooter() {
  return (
    <footer className="cr-footer">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <Image src="/assets/img/crimson/logo-new-sm-wh.png" alt="The Crimson PR" width={400} height={125} sizes="180px" className="cr-footer__logo" />
            <ul className="cr-footer__offer">
              {offerings.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
          <div className="col-lg-2 col-sm-6">
            <h3 className="cr-footer__title cr-mono">Services</h3>
            <ul className="cr-footer__links">
              {services.map((s) => <li key={s.title}><a href={s.href}>{s.title}</a></li>)}
            </ul>
          </div>
          <div className="col-lg-2 col-sm-6">
            <h3 className="cr-footer__title cr-mono">Contact</h3>
            <ul className="cr-footer__links">
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.consultUrl} {...EXTERNAL}>Book a call</a></li>
            </ul>
            <ul className="cr-footer__social">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} {...EXTERNAL} aria-label={`${s.label} (opens in a new tab)`}><i className={s.icon} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-4">
            <h3 className="cr-footer__title cr-mono">The Crimson brief</h3>
            <p className="cr-footer__note">
              Strategic PR insights for extraordinary individuals. Build your authority, improve your visibility and win your petition.
            </p>
            <SubscribeForm />
          </div>
        </div>

        <div className="cr-footer__bottom">
          <p>© 2026 The Crimson PR by CrimsonMark LLC. All rights reserved.</p>
          <p className="cr-footer__disclaimer">
            The Crimson PR is a PR and publishing agency, not a law firm, and does not provide legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
