import type { ComponentProps } from "react";
import NextLink from "next/link";
import { onWordPress } from "@/lib/asset";

/**
 * The link to use for pages of this site, in place of next/link.
 * On WordPress every background prefetch a Next link makes would start WordPress (dozens per page view),
 * so there a link is an ordinary one and each page is a normal page load.
 */
export default function SiteLink({ href, prefetch, replace, scroll, ...rest }: ComponentProps<typeof NextLink>) {
  if (!onWordPress) return <NextLink href={href} prefetch={prefetch} replace={replace} scroll={scroll} {...rest} />;
  return <a href={String(href)} {...rest} />;
}
