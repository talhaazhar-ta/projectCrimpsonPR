"use client";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import ContactForm from "@/components/crimson/ContactForm";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import { contact, cta, EXTERNAL, formsBase } from "@/data/crimson-site";
import { allFaqs } from "@/data/crimson-faqs";
import { contactBooking, contactCta, contactFaqIds, contactForm, contactHero, contactSteps, helpWith, contactStepsHead, replyNote } from "@/data/crimson-contact";

const channels = [
  { label: "Phone", value: contact.phone, href: contact.phoneHref, note: "Call us directly." },
  { label: "WhatsApp", value: "Message us", href: contact.whatsappUrl, note: "Quick questions, any time zone.", external: true },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, note: "Send us your brief." },
];

const faqs = contactFaqIds
  .map((id) => allFaqs.find((f) => f.id === id))
  .filter((f): f is (typeof allFaqs)[number] => Boolean(f));

export default function CrimsonContact() {
  return (
    <CrimsonShell>
      <PageHero crumb="Contact" kicker={contactHero.kicker} title={contactHero.title} lead={contactHero.lead} primary={{ label: cta.secondary, href: contact.consultUrl }} />

      <section className="cr-section cr-contact" aria-labelledby="cr-book-title">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              {formsBase && (
                <div className="cr-formcard cr-reveal">
                  <h2 className="cr-h2">{contactForm.title}</h2>
                  <p className="cr-sub">{replyNote} {contactForm.text}</p>
                  <ContactForm />
                </div>
              )}
              <div className="cr-formcard cr-reveal">
                <h2 id="cr-book-title" className="cr-h2">{contactBooking.title}</h2>
                <p className="cr-sub">{contactBooking.text}</p>
                <ul className="cr-checks">
                  {contactBooking.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="cr-hero__actions">
                  <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary">Choose a time</a>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <aside className="cr-reach" aria-label="Other ways to reach us">
                <span className="cr-kicker cr-reveal">Reach us directly</span>
                <ul className="cr-reach__list" data-reveal-stagger>
                  {channels.map((c) => (
                    <li key={c.label} className="cr-reveal">
                      <span className="cr-mono">{c.label}</span>
                      <a href={c.href} {...(c.external ? EXTERNAL : {})}>{c.value}</a>
                      <p>{c.note}</p>
                    </li>
                  ))}
                </ul>
                <div className="cr-reach__help cr-reveal">
                  <span className="cr-mono">What we help with</span>
                  <ul>
                    {helpWith.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
                {contact.socials.length > 0 && (
                  <ul className="cr-reach__social cr-reveal" aria-label="Social media">
                    {contact.socials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} {...EXTERNAL} aria-label={`${s.label} (opens in a new tab)`}><i className={s.icon} aria-hidden="true" /></a>
                      </li>
                    ))}
                  </ul>
                )}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps items={contactSteps} kicker={contactStepsHead.kicker} title={contactStepsHead.title} />
      <FaqAccordion items={faqs} />
      <CtaBand kicker={contactCta.kicker} title={contactCta.title} text={contactCta.text} primary={{ label: cta.secondary, href: contact.consultUrl }} secondary={{ label: "Message us on WhatsApp", href: contact.whatsappUrl }} />
    </CrimsonShell>
  );
}
