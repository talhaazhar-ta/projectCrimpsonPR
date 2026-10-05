import CrimsonShell from "@/components/crimson/CrimsonShell";
import PageHero from "@/components/crimson/PageHero";
import ServicesIndex from "@/components/crimson/ServicesIndex";
import AudienceGrid from "@/components/crimson/AudienceGrid";
import IntegratedCampaign from "@/components/crimson/IntegratedCampaign";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import CtaBand from "@/components/crimson/CtaBand";
import { serviceHref, services, servicesCta, servicesHero } from "@/data/crimson-services";

const cards = services.map((s) => ({ no: s.no, title: s.title, text: s.summary, href: serviceHref(s.slug) }));

export default function CrimsonServices() {
  return (
    <CrimsonShell>
      <PageHero crumb="What we do" kicker={servicesHero.kicker} title={servicesHero.title} lead={servicesHero.lead} />
      <ServicesIndex
        kicker="Services"
        title="Everything we do"
        text={["Hire us for one service or combine several. Each page explains what is included."]}
        cards={cards}
        all={{ label: "Explore the media network", href: "/global-media" }}
      />
      <IntegratedCampaign />
      <ProcessSteps />
      <AudienceGrid />
      <FaqAccordion />
      <CtaBand kicker={servicesCta.kicker} title={servicesCta.title} text={servicesCta.text} />
    </CrimsonShell>
  );
}
