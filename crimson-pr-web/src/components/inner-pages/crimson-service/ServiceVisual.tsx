import FlowDiagram from "@/components/crimson/FlowDiagram";
import VideoPhones from "@/components/crimson/VideoPhones";
import { CreatorPhones, HeadlineStack, ProfileCard, StudioDeck } from "@/components/crimson/Visuals";
import { funnelSteps, type Service } from "@/data/crimson-services";

/** The drawing in a service page hero, chosen by the service's `visual` entry. */
export default function ServiceVisual({ visual }: { visual: Service["visual"] }) {
  switch (visual.kind) {
    case "headlines":
      return <HeadlineStack items={visual.items} />;
    case "phones":
      return <CreatorPhones labels={visual.labels} />;
    case "videos":
      return <VideoPhones />;
    case "profile":
      return <ProfileCard assets={visual.assets} />;
    case "deck":
      return <StudioDeck />;
    case "funnel":
      return <FlowDiagram steps={funnelSteps} label="From awareness to growth" variant="funnel" />;
  }
}
