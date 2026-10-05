import Image from "next/image";
import { EXTERNAL } from "@/data/crimson-site";
import { team } from "@/data/crimson-work";

/** Real team members only. Renders nothing until crimson-work.ts has some. */
export default function TeamGrid() {
  if (!team.length) return null;
  return (
    <section className="cr-section cr-team" id="team" aria-labelledby="cr-team-title">
      <div className="container">
        <div className="cr-head">
          <span className="cr-kicker cr-reveal">Team</span>
          <h2 id="cr-team-title" className="cr-h2 cr-h2--xl cr-reveal">The people behind the visibility.</h2>
        </div>
        <ul className="cr-team__grid" data-reveal-stagger>
          {team.map((m) => (
            <li key={m.name} className="cr-team__card cr-reveal">
              <div className="cr-team__photo">
                {m.photo ? (
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(max-width: 575px) 92vw, (max-width: 991px) 46vw, 300px" />
                ) : (
                  <span aria-hidden="true">{m.name.split(" ").map((n) => n[0]).join("")}</span>
                )}
              </div>
              <h3 className="cr-h3">{m.name}</h3>
              <p className="cr-mono cr-team__role">{m.role}</p>
              <p className="cr-team__spec">{m.specialization}</p>
              <p>{m.bio}</p>
              {m.linkedin && (
                <a href={m.linkedin} {...EXTERNAL} className="cr-btn cr-btn--link">
                  LinkedIn <span className="visually-hidden">profile of {m.name} (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
