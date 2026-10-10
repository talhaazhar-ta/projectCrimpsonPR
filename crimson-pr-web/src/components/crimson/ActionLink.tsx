import type { ReactNode } from "react";
import Link from "@/components/crimson/SiteLink";
import { EXTERNAL } from "@/data/crimson-site";

type Props = { href: string; className?: string; onClick?: () => void; children: ReactNode };

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** A link to a page of the site, or to another site (the booking page) in a new tab. */
export default function ActionLink({ href, className, onClick, children }: Props) {
  return isExternal(href) ? (
    <a href={href} {...EXTERNAL} className={className} onClick={onClick}>{children}</a>
  ) : (
    <Link href={href} className={className} onClick={onClick}>{children}</Link>
  );
}
