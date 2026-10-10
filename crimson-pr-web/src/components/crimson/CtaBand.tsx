import { contact, cta } from "@/data/crimson-site";
import ActionLink from "./ActionLink";
import { finalCta } from "@/data/crimson-home";

type Action = { label: string; href: string };
type Props = {
  kicker?: string;
  title?: string;
  text?: string;
  /** Main action. Defaults to "Start a project". */
  primary?: Action;
  /** Second action. Defaults to "Book a consultation"; pass `false` to leave it out. */
  secondary?: Action | false;
};

export default function CtaBand({ kicker = finalCta.kicker, title = finalCta.title, text = finalCta.text, primary, secondary }: Props) {
  const main = primary ?? { label: cta.primary, href: contact.projectUrl };
  const second = secondary === false ? null : secondary ?? { label: cta.secondary, href: contact.consultUrl };
  return (
    <section className="cr-cta" aria-labelledby="cr-cta-title">
      <div className="container">
        <div className="cr-cta__inner cr-reveal">
          <span className="cr-kicker cr-kicker--light">{kicker}</span>
          <h2 id="cr-cta-title" className="cr-h2 cr-reveal">{title}</h2>
          <p>{text}</p>
          <div className="cr-cta__actions">
            <ActionLink href={main.href} className="cr-btn cr-btn--light">{main.label}</ActionLink>
            {/* Never two buttons to the same place. */}
            {second && second.href !== main.href && <ActionLink href={second.href} className="cr-btn cr-btn--ghost">{second.label}</ActionLink>}
          </div>
        </div>
      </div>
    </section>
  );
}
