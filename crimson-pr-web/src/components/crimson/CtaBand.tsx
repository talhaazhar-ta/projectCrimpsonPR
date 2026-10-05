import Link from "next/link";
import { contact, cta, EXTERNAL } from "@/data/crimson-site";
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

const isExternal = (href: string) => /^https?:\/\//.test(href);

function Button({ action, className }: { action: Action; className: string }) {
  return isExternal(action.href) ? (
    <a href={action.href} {...EXTERNAL} className={className}>{action.label}</a>
  ) : (
    <Link href={action.href} className={className}>{action.label}</Link>
  );
}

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
            <Button action={main} className="cr-btn cr-btn--light" />
            {/* Never two buttons to the same place. */}
            {second && second.href !== main.href && <Button action={second} className="cr-btn cr-btn--ghost" />}
          </div>
        </div>
      </div>
    </section>
  );
}
