import CrimsonShell from "@/components/crimson/CrimsonShell";
import HeroEditorial from "@/components/crimson/HeroEditorial";
import BrandTicker from "@/components/crimson/BrandTicker";
import StatsBand from "@/components/crimson/StatsBand";
import ServicesIndex from "@/components/crimson/ServicesIndex";
import GlobalMedia from "@/components/crimson/GlobalMedia";
import OutletDirectory from "@/components/crimson/OutletDirectory";
import LogoMarquee from "@/components/crimson/LogoMarquee";
import VideoPhones from "@/components/crimson/VideoPhones";
import VideoShowcase from "@/components/crimson/VideoShowcase";
import FeatureSection from "@/components/crimson/FeatureSection";
import DigitalGrowth from "@/components/crimson/DigitalGrowth";
import FlowDiagram from "@/components/crimson/FlowDiagram";
import IntegratedCampaign from "@/components/crimson/IntegratedCampaign";
import CaseStudies from "@/components/crimson/CaseStudies";
import Testimonials from "@/components/crimson/Testimonials";
import CtaBand from "@/components/crimson/CtaBand";
import { Equation, HeadlineStack, ProfileCard, StudioDeck } from "@/components/crimson/Visuals";
import {
  aboutTeaser, aiHeadlines, aiTech, influence, personalBrand, personalBrandAssets, reach, studio, visaCategories, visaMedia, type Feature,
} from "@/data/crimson-home";
import { aboutEquation } from "@/data/crimson-about";
import { pipelineSteps } from "@/data/crimson-services";

const about: Feature = { id: "about", ...aboutTeaser };

// Section order follows the rebrand brief (section 29).
export default function CrimsonHome() {
  return (
    <CrimsonShell className="cr-home">
      {/* 01 */}
      <HeroEditorial />
      <BrandTicker />
      {/* 02 */}
      <StatsBand kicker={reach.kicker} title={reach.title} text={reach.text} />
      {/* 03 */}
      <ServicesIndex layout="cards" />
      {/* 04 */}
      <GlobalMedia />
      <OutletDirectory limit={6} />
      <LogoMarquee />
      {/* 05 */}
      <FeatureSection feature={influence} visual={<VideoPhones />} />
      <VideoShowcase />
      {/* 06 */}
      <DigitalGrowth />
      {/* 07 */}
      <FeatureSection
        feature={personalBrand}
        reverse
        visual={<ProfileCard assets={personalBrandAssets} />}
      />
      {/* 08 */}
      <FeatureSection feature={aiTech} tone="dark" visual={<HeadlineStack items={aiHeadlines} />} />
      {/* 09 */}
      <FeatureSection feature={studio} tone="paper" reverse visual={<StudioDeck />}>
        <FlowDiagram steps={pipelineSteps} label="From microphone to audience" variant="line" />
      </FeatureSection>
      {/* 10 */}
      <IntegratedCampaign />
      {/* 11: shown once verified case studies exist */}
      <CaseStudies limit={3} />
      {/* 12 */}
      <FeatureSection
        feature={visaMedia}
        visual={
          <div className="cr-feat__for cr-reveal">
            <p className="cr-mono cr-feat__label">{visaCategories.label}</p>
            <ul className="cr-pills">
              {visaCategories.items.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        }
      />
      {/* 13 */}
      <FeatureSection feature={about} tone="paper" reverse visual={<Equation terms={aboutEquation} />} />
      {/* 14: shown once real testimonials exist */}
      <Testimonials />
      {/* 15 */}
      <CtaBand />
    </CrimsonShell>
  );
}
