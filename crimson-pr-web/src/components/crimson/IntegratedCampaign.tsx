import { campaign } from "@/data/crimson-home";
import FlowDiagram from "./FlowDiagram";

/** Home section 10: one example campaign, to show the services working as a system. */
export default function IntegratedCampaign() {
  return (
    <section className="cr-section cr-campaign" id="integrated-campaign" aria-labelledby="cr-campaign-title">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-5">
            <div className="cr-head cr-head--sticky">
              <span className="cr-kicker cr-kicker--light cr-reveal">{campaign.kicker}</span>
              <h2 id="cr-campaign-title" className="cr-h2 cr-h2--xl cr-reveal">{campaign.title}</h2>
              <p className="cr-sub cr-reveal">{campaign.text}</p>
            </div>
          </div>
          <div className="col-lg-7">
            <p className="cr-mono cr-campaign__example cr-reveal">{campaign.example}</p>
            <FlowDiagram
              steps={campaign.steps.map((s) => ({ label: s.channel, text: s.text }))}
              label={campaign.example}
              variant="stack"
              result={{ label: campaign.result.channel, text: campaign.result.text }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
