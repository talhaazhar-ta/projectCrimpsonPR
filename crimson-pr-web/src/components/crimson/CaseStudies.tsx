"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/crimson/SiteLink";
import { caseStudies, workCategories, type CaseStudy } from "@/data/crimson-work";

const ALL = "All";

type Props = {
  /** Only cases tagged with this service slug. */
  service?: string;
  /** Show at most this many, with a link to the full list. */
  limit?: number;
  kicker?: string;
  title?: string;
  /** Category filter (the /our-work page). */
  filter?: boolean;
};

const facts = (c: CaseStudy) =>
  [
    ["Objective", c.objective],
    ["Strategy", c.strategy],
    ["Execution", c.execution],
    ["Media", c.media],
    ["Social", c.social],
    ["Influencers", c.influencers],
  ].filter((f): f is [string, string] => Boolean(f[1]));

/** Verified case studies only. Renders nothing until crimson-work.ts has some. */
export default function CaseStudies({ service, limit, kicker = "Case studies", title = "Work that gets seen.", filter = false }: Props) {
  const [category, setCategory] = useState<string>(ALL);
  const pool = service ? caseStudies.filter((c) => c.services?.includes(service)) : caseStudies;
  if (!pool.length) return null;

  const used = workCategories.filter((w) => pool.some((c) => c.category === w));
  const shown = pool.filter((c) => category === ALL || c.category === category).slice(0, limit ?? pool.length);

  return (
    <section className="cr-section cr-cases" id="case-studies" aria-labelledby="cr-cases-title">
      <div className="container">
        <div className="cr-carousel-head">
          <div className="cr-head mb-0">
            <span className="cr-kicker cr-reveal">{kicker}</span>
            <h2 id="cr-cases-title" className="cr-h2 cr-h2--xl cr-reveal">{title}</h2>
          </div>
          {limit && pool.length > limit && (
            <Link href="/our-work" className="cr-btn cr-btn--link cr-reveal">All case studies <span aria-hidden="true">→</span></Link>
          )}
        </div>

        {filter && used.length > 1 && (
          <ul className="cr-blog-cats cr-cases__cats" aria-label="Filter by category">
            {[ALL, ...used].map((c) => (
              <li key={c}>
                <button type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
              </li>
            ))}
          </ul>
        )}

        {/* The wrapper stays mounted; cards swapped in by the filter fade in with CSS (see .cr-blog-grid--live). */}
        <div className="cr-reveal">
          <div className="cr-cases__grid cr-blog-grid--live">
            {shown.map((c) => (
              <article key={c.slug} className="cr-case">
                {c.img && (
                  <div className="cr-case__img">
                    <Image src={c.img} alt={c.imgAlt ?? ""} fill sizes="(max-width: 991px) 92vw, 600px" />
                  </div>
                )}
                <div className="cr-case__body">
                  <p className="cr-post__meta">
                    <span className="cr-mono cr-post__cat">{c.category}</span>
                    <span className="cr-mono">{c.industry}</span>
                  </p>
                  <h3 className="cr-h3">{c.client}</h3>
                  <dl className="cr-case__facts">
                    {facts(c).map(([k, v]) => (
                      <div key={k}>
                        <dt className="cr-mono">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.results.length > 0 && (
                    <>
                      <p className="cr-mono cr-case__label">Results</p>
                      <ul className="cr-checks">
                        {c.results.map((r) => <li key={r}>{r}</li>)}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
