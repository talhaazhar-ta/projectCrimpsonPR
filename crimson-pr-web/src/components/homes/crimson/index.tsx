"use client";
import CrimsonShell from "@/components/crimson/CrimsonShell";
import HeroSlider from "@/components/crimson/HeroSlider";
import LogoMarquee from "@/components/crimson/LogoMarquee";
import PathwaySelector from "@/components/crimson/PathwaySelector";
import MediaOutlets from "@/components/crimson/MediaOutlets";
import ServicesIndex from "@/components/crimson/ServicesIndex";
import StatsBand from "@/components/crimson/StatsBand";
import ProcessSteps from "@/components/crimson/ProcessSteps";
import BusinessPlans from "@/components/crimson/BusinessPlans";
import SciencePublications from "@/components/crimson/SciencePublications";
import ProfileDevelopment from "@/components/crimson/ProfileDevelopment";
import Testimonials from "@/components/crimson/Testimonials";
import FaqAccordion from "@/components/crimson/FaqAccordion";
import Insights from "@/components/crimson/Insights";
import CtaBand from "@/components/crimson/CtaBand";

export default function CrimsonHome() {
  return (
    <CrimsonShell>
      <HeroSlider />
      <LogoMarquee />
      <PathwaySelector />
      <MediaOutlets />
      <ServicesIndex />
      <StatsBand />
      <ProcessSteps />
      <BusinessPlans />
      <SciencePublications />
      <ProfileDevelopment />
      <Testimonials />
      <FaqAccordion />
      <Insights />
      <CtaBand />
    </CrimsonShell>
  );
}
