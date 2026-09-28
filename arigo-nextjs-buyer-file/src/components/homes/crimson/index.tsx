"use client";
import CrimsonHeader from "@/components/crimson/CrimsonHeader";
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
import CrimsonFooter from "@/components/crimson/CrimsonFooter";
import BackToTop from "@/components/crimson/BackToTop";
import { useReveal } from "@/components/crimson/hooks";

// Scroll reveals come from `useReveal`; the template's Wrapper (wowjs, custom
// cursor, GSAP text effects) is intentionally not used on this page.
export default function CrimsonHome() {
  useReveal();

  return (
    <div className="cr-page">
      <a href="#main" className="cr-skip">Skip to content</a>
      <CrimsonHeader />
      <main id="main" tabIndex={-1}>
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
      </main>
      <CrimsonFooter />
      <BackToTop />
    </div>
  );
}
