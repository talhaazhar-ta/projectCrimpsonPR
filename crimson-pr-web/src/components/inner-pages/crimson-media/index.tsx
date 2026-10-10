import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import StatsBand from "@/components/crimson/StatsBand";
import LogoMarquee from "@/components/crimson/LogoMarquee";
import OutletDirectory from "@/components/crimson/OutletDirectory";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import CaseStudies from "@/components/crimson/CaseStudies";
import CtaBand from "@/components/crimson/CtaBand";
import { reach } from "@/data/crimson-home";
import { mediaCta, mediaFinder, mediaHero, mediaHow } from "@/data/crimson-media";
import { getService } from "@/data/crimson-services";
import { contact } from "@/data/crimson-site";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import MediaFinder from "./MediaFinder";

const primary = { label: mediaFinder.cta, href: "#finder" };
const faqs = getService("pr-agency")?.faqs ?? [];

export default function CrimsonMedia() {
  return (
    <CrimsonShell>
      <PageHero crumb="Media network" kicker={mediaHero.kicker} title={mediaHero.title} lead={mediaHero.lead} primary={primary} />
      <StatsBand kicker={reach.kicker} title={reach.title} text={reach.text} />
      <MediaFinder />
      <OutletDirectory />
      <LogoMarquee />
      <ProcessSteps items={mediaHow.steps} kicker={mediaHow.kicker} title={mediaHow.title} />
      <CaseStudies service="pr-agency" limit={3} kicker="Our work" title="Media campaigns" />
      <FaqAccordion items={faqs} />
      <CtaBand kicker={mediaCta.kicker} title={mediaCta.title} text={mediaCta.text} primary={{ label: "Get media strategy", href: contact.projectUrl }} />
    </CrimsonShell>
  );
}
