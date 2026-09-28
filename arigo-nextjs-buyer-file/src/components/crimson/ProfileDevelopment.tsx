import Image from "next/image";
import { contact, EXTERNAL } from "@/data/crimson-home";

const points = [
  "Your professional narrative, written by experts",
  "Achievements mapped to O-1, EB-1, EB-2 NIW, E-2 and L-1 criteria",
  "Positioned as a leading authority in your field",
];

export default function ProfileDevelopment() {
  return (
    <section className="cr-profile" aria-labelledby="cr-profile-title">
      <div className="cr-profile__grid">
        <div className="cr-profile__img">
          <Image
            src="/assets/img/crimson/usalib.jpg"
            alt="The Statue of Liberty in front of the US flag"
            fill
            sizes="(max-width: 991px) 100vw, 42vw"
          />
        </div>
        <div className="cr-profile__body">
          <span className="cr-kicker cr-kicker--light cr-reveal">Profile development</span>
          <h2 id="cr-profile-title" className="cr-h2 cr-reveal">We develop your profile for USA immigration</h2>
          <p className="cr-reveal">
            Our team crafts a comprehensive profile that highlights your exceptional abilities, achievements and
            contributions, and makes sure it meets the strict criteria of your visa category. The result is a
            compelling case for your extraordinary ability.
          </p>
          <ul className="cr-checks cr-checks--light" data-reveal-stagger>
            {points.map((p) => <li key={p} className="cr-reveal">{p}</li>)}
          </ul>
          <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--light mt-3 cr-reveal">
            Get a consultation
          </a>
        </div>
      </div>
    </section>
  );
}
