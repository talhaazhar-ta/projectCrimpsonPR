import Link from "@/components/crimson/SiteLink";
import { outletDirectory, outletGroups } from "@/data/crimson-media";

type Props = {
  /** Show only the first names of each group, with a link to the full list. */
  limit?: number;
};

/** Named outlets in three groups. Full list on /global-media, a short version on the home page. */
export default function OutletDirectory({ limit }: Props) {
  const teaser = limit !== undefined;
  return (
    <section className={`cr-section cr-outlets${teaser ? " cr-outlets--teaser" : ""}`} id={teaser ? undefined : "outlets"} aria-labelledby="cr-outlets-title">
      <div className="container">
        <div className="cr-head cr-head--split">
          <div>
            <span className="cr-kicker cr-reveal">{outletDirectory.kicker}</span>
            <h2 id="cr-outlets-title" className="cr-h2 cr-h2--xl cr-reveal">{outletDirectory.title}</h2>
          </div>
          <p className="cr-sub cr-reveal">{outletDirectory.text}</p>
        </div>

        <div className="cr-outlets__groups" data-reveal-stagger>
          {outletGroups.map((g) => {
            const shown = teaser ? g.outlets.slice(0, limit) : g.outlets;
            const more = g.outlets.length - shown.length;
            return (
              <div key={g.title} className={`cr-outlets__group cr-reveal${!teaser && g.outlets.length > 12 ? " is-long" : ""}`}>
                <h3 className="cr-outlets__title">
                  {g.title} <span className="cr-outlets__count">{g.outlets.length}</span>
                </h3>
                <ul>
                  {shown.map((o) => <li key={o}>{o}</li>)}
                </ul>
                {more > 0 && <p className="cr-outlets__more">and {more} more</p>}
              </div>
            );
          })}
        </div>

        {teaser && (
          <div className="cr-outlets__foot cr-reveal">
            <Link href={outletDirectory.cta.href} className="cr-btn cr-btn--link">
              {outletDirectory.cta.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
