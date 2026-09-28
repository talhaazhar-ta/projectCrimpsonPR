import Image from "next/image";
import { businessPlans } from "@/data/crimson-home";

export default function BusinessPlans() {
  return (
    <section className="cr-section cr-plans" aria-labelledby="cr-plans-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-5">
            <figure className="cr-book cr-reveal">
              <Image
                src="/assets/img/crimson/book.png"
                alt="Cover of an E-2, EB-2 NIW and L-1 business plan by The Crimson PR"
                width={370}
                height={480}
                sizes="(max-width: 991px) 70vw, 380px"
              />
            </figure>
          </div>
          <div className="col-lg-7">
            <div className="cr-head">
              <span className="cr-kicker cr-reveal">Business plans</span>
              <h2 id="cr-plans-title" className="cr-h2 cr-reveal">Business plans for EB-2 NIW, E-2 and L-1</h2>
              <p className="cr-sub cr-reveal">
                Strengthen your EB-2 NIW, E-2 or L-1 application with a tailored plan that meets every requirement.
              </p>
            </div>
            <div className="cr-plan-list" data-reveal-stagger>
              {businessPlans.map((b) => (
                <div key={b.tag} className="cr-plan cr-reveal">
                  <span className="cr-plan__tag">{b.tag}</span>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
            <a href="https://thecrimsonpr.com/business-plan/" className="cr-btn cr-btn--primary mt-4 cr-reveal">Get a business plan</a>
          </div>
        </div>
      </div>
    </section>
  );
}
